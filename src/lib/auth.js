import { cookies } from "next/headers";
import { signSession, verifySession } from "./jwt";
import { getServiceSupabase } from "./supabase";

export const SESSION_COOKIE = "ks_session";
export const ADMIN_COOKIE = "ks_admin";

const WEEK_SECONDS = 60 * 60 * 24 * 7;

const baseCookie = {
  httpOnly: true, // unreadable from JS, so XSS cannot steal the session
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax", // survives top-level navigation, blocks cross-site POSTs
  path: "/",
};

// ---------------------------------------------------------------- session

export async function setSessionCookie({ userId, email }) {
  const store = await cookies();
  store.set(SESSION_COOKIE, signSession({ userId, email }), {
    ...baseCookie,
    maxAge: WEEK_SECONDS,
  });
}

export async function clearSessionCookie() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

/**
 * The logged-in user's token payload, or null.
 * Cheap — no database round trip. Use when the id/email is enough.
 */
export async function getSessionUser() {
  const store = await cookies();
  return verifySession(store.get(SESSION_COOKIE)?.value);
}

/**
 * The logged-in user's full database row, or null.
 *
 * Hits the database, so it also catches a token that is validly signed but
 * whose user has since been deleted.
 */
export async function getCurrentUser() {
  const session = await getSessionUser();
  if (!session) return null;

  const supabase = getServiceSupabase();
  const { data, error } = await supabase
    .from("users")
    .select("id, email, name, phone, avatar_url, gender, is_admin, created_at")
    .eq("id", session.userId)
    .maybeSingle();

  if (error || !data) return null;
  return data;
}

/**
 * Find the user for this email, creating one on first login.
 * OTP verification is the proof of ownership, so reaching here means the
 * address is confirmed.
 */
export async function findOrCreateUser(email, name = null) {
  const supabase = getServiceSupabase();
  const normalized = String(email).trim().toLowerCase();

  const { data: existing, error: lookupError } = await supabase
    .from("users")
    .select("id, email, name, is_admin")
    .eq("email", normalized)
    .maybeSingle();

  if (lookupError) throw lookupError;

  if (existing) {
    const patch = { last_login_at: new Date().toISOString() };

    // Fill in a name from signup if we never captured one, but never
    // overwrite a name the user has already set on their profile.
    if (name && !existing.name) patch.name = name;

    await supabase.from("users").update(patch).eq("id", existing.id);
    return { ...existing, ...(patch.name ? { name: patch.name } : {}) };
  }

  const { data: created, error: insertError } = await supabase
    .from("users")
    .insert({
      email: normalized,
      name: name || null,
      last_login_at: new Date().toISOString(),
    })
    .select("id, email, name, is_admin")
    .single();

  if (insertError) throw insertError;
  return created;
}

// ------------------------------------------------------------------ admin

export async function setAdminCookie() {
  const store = await cookies();
  // Signed like a session so it cannot be forged by setting a cookie value.
  store.set(ADMIN_COOKIE, signSession({ userId: "admin", email: "admin" }), {
    ...baseCookie,
    maxAge: WEEK_SECONDS,
  });
}

export async function clearAdminCookie() {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
}

export async function isAdmin() {
  const store = await cookies();
  const payload = verifySession(store.get(ADMIN_COOKIE)?.value);
  if (payload?.userId === "admin") return true;

  // A logged-in user flagged is_admin also counts.
  const user = await getCurrentUser();
  return Boolean(user?.is_admin);
}

// ------------------------------------------------------------- guard util

/**
 * Standard 401 body for route handlers.
 */
export function unauthorized(message = "Not signed in") {
  return Response.json({ success: false, error: message }, { status: 401 });
}
