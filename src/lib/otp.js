import crypto from "crypto";
import { getServiceSupabase } from "./supabase";

const OTP_LENGTH = 6;
const OTP_TTL_MINUTES = 10;
const MAX_ATTEMPTS = 5;

// Rate limit: at most this many sends per email inside the window.
const RATE_LIMIT_COUNT = 3;
const RATE_LIMIT_MINUTES = 15;

/**
 * Cryptographically random numeric code.
 *
 * Math.random() is not suitable here — it is predictable enough that an
 * attacker who sees a few codes can narrow the next one. randomInt draws
 * from the same CSPRNG as key generation.
 */
export function generateOTP() {
  const max = 10 ** OTP_LENGTH;
  return String(crypto.randomInt(0, max)).padStart(OTP_LENGTH, "0");
}

/**
 * Codes are stored hashed, never in plaintext: a leaked database dump
 * must not hand over live login codes.
 *
 * SHA-256 (not bcrypt) is deliberate. The input is a 6-digit code with only
 * a million possibilities, so no hash function meaningfully resists a brute
 * force of the space. What actually protects the code is the 10-minute
 * expiry and the 5-attempt cap; the hash only limits damage from a dump.
 * A slow hash here would just add latency to every login.
 */
function hashOTP(email, otp) {
  return crypto
    .createHash("sha256")
    .update(`${normalizeEmail(email)}:${otp}`)
    .digest("hex");
}

export function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeEmail(email));
}

/**
 * True when this email has requested too many codes recently.
 * Stops the endpoint being used to spam someone's inbox, and caps the
 * cost of an attacker burning through our Resend quota.
 *
 * Counts otp_sends, not otps: createOTP deletes the previous unconsumed
 * code before inserting a new one, so `otps` never holds more than one row
 * per email and could never show a rate to limit against.
 */
export async function isRateLimited(email) {
  const supabase = getServiceSupabase();
  const since = new Date(Date.now() - RATE_LIMIT_MINUTES * 60_000).toISOString();

  const { count, error } = await supabase
    .from("otp_sends")
    .select("id", { count: "exact", head: true })
    .eq("email", normalizeEmail(email))
    .gte("created_at", since);

  if (error) throw error;
  return (count ?? 0) >= RATE_LIMIT_COUNT;
}

/**
 * Store a new code, replacing any live one for this email.
 * Returns the plaintext code so the caller can email it — it is never
 * recoverable from the database afterwards.
 */
export async function createOTP(email) {
  const supabase = getServiceSupabase();
  const normalized = normalizeEmail(email);
  const otp = generateOTP();

  // A unique partial index allows only one unconsumed row per email, so
  // clear the previous one first. Requesting a new code invalidates the old.
  await supabase.from("otps").delete().eq("email", normalized).is("consumed_at", null);

  const { error } = await supabase.from("otps").insert({
    email: normalized,
    otp_hash: hashOTP(normalized, otp),
    expires_at: new Date(Date.now() + OTP_TTL_MINUTES * 60_000).toISOString(),
  });

  if (error) throw error;

  // Append-only send log, used by isRateLimited. Kept separate from `otps`
  // because that row is deleted whenever a fresh code is requested.
  await supabase.from("otp_sends").insert({ email: normalized });

  return { otp, expiresInMinutes: OTP_TTL_MINUTES };
}

/**
 * Check a submitted code and consume it on success.
 *
 * Returns { ok: true } or { ok: false, reason } — never throws on a wrong
 * code, since that is an expected outcome rather than an error.
 */
export async function verifyOTP(email, otp) {
  const supabase = getServiceSupabase();
  const normalized = normalizeEmail(email);

  const { data: row, error } = await supabase
    .from("otps")
    .select("id, otp_hash, expires_at, attempts")
    .eq("email", normalized)
    .is("consumed_at", null)
    .maybeSingle();

  if (error) throw error;
  if (!row) return { ok: false, reason: "no_code" };

  if (new Date(row.expires_at) < new Date()) {
    await supabase.from("otps").delete().eq("id", row.id);
    return { ok: false, reason: "expired" };
  }

  // Cap guesses so the 1-in-a-million code space cannot be walked.
  if (row.attempts >= MAX_ATTEMPTS) {
    await supabase.from("otps").delete().eq("id", row.id);
    return { ok: false, reason: "too_many_attempts" };
  }

  const submitted = hashOTP(normalized, String(otp || "").trim());
  const expected = row.otp_hash;

  // Compare in constant time. A plain === leaks, through its timing, how
  // many leading characters matched — enough to reconstruct the hash byte
  // by byte across many requests.
  const match =
    submitted.length === expected.length &&
    crypto.timingSafeEqual(Buffer.from(submitted), Buffer.from(expected));

  if (!match) {
    await supabase
      .from("otps")
      .update({ attempts: row.attempts + 1 })
      .eq("id", row.id);
    return { ok: false, reason: "invalid", attemptsLeft: MAX_ATTEMPTS - row.attempts - 1 };
  }

  // Single use: mark consumed so the same code cannot be replayed.
  await supabase
    .from("otps")
    .update({ consumed_at: new Date().toISOString() })
    .eq("id", row.id);

  return { ok: true };
}
