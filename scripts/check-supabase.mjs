/**
 * Phase 1 verification: confirms .env.local is wired up, the schema exists,
 * and RLS is actually enforcing on the anon key.
 *
 * Usage: npm run check:supabase
 */
import { readFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";

// Minimal .env.local loader so this runs without extra deps.
function loadEnv(path = ".env.local") {
  let raw;
  try {
    raw = readFileSync(path, "utf8");
  } catch {
    fail(`${path} not found. Copy .env.example to .env.local and fill it in.`);
  }

  for (const line of raw.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = value;
  }
}

const green = (s) => `\x1b[32m${s}\x1b[0m`;
const red = (s) => `\x1b[31m${s}\x1b[0m`;
const dim = (s) => `\x1b[2m${s}\x1b[0m`;

let failed = false;
const ok = (msg) => console.log(`${green("PASS")}  ${msg}`);
const bad = (msg, hint) => {
  failed = true;
  console.log(`${red("FAIL")}  ${msg}`);
  if (hint) console.log(`      ${dim(hint)}`);
};
function fail(msg) {
  console.log(`${red("FAIL")}  ${msg}`);
  process.exit(1);
}

loadEnv();

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

console.log("\nKnown Strangers — Supabase Phase 1 check\n");

// --- 1. env vars present -------------------------------------------------
const required = {
  NEXT_PUBLIC_SUPABASE_URL: url,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: anonKey,
  SUPABASE_SERVICE_ROLE_KEY: serviceKey,
  JWT_SECRET: process.env.JWT_SECRET,
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD,
};

for (const [key, value] of Object.entries(required)) {
  if (value) ok(`${key} is set`);
  else bad(`${key} is empty`, "Fill it in .env.local");
}

if (!url || !anonKey || !serviceKey) {
  console.log(`\n${red("Stopping — fill in the Supabase keys first.")}\n`);
  process.exit(1);
}

if (anonKey === serviceKey) {
  bad(
    "ANON_KEY and SERVICE_ROLE_KEY are identical",
    "You likely pasted the same key twice. They are different keys in the dashboard."
  );
}

// --- 2. every table exists ----------------------------------------------
const admin = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const tables = [
  "users", "otps", "products", "product_images", "product_sizes",
  "collections", "product_collections", "orders", "order_items",
  "order_timeline", "addresses", "wishlist", "carts", "coupons",
  "reviews", "site_content", "settings", "media",
];

console.log("");
const missing = [];
for (const table of tables) {
  const { error } = await admin.from(table).select("*", { head: true, count: "exact" });
  if (error) missing.push(table);
}

if (missing.length === 0) {
  ok(`all ${tables.length} tables exist`);
} else {
  bad(
    `missing ${missing.length} table(s): ${missing.join(", ")}`,
    "Run supabase/migrations/001_schema.sql in the SQL Editor."
  );
}

// --- 3. RLS actually blocks the anon key --------------------------------
console.log("");
const anon = createClient(url, anonKey);

// otps has RLS on and zero policies -> anon must read nothing.
const { data: otpRows, error: otpErr } = await anon.from("otps").select("id").limit(1);
if (otpErr || (otpRows && otpRows.length === 0)) {
  ok("RLS blocks anonymous reads of otps");
} else {
  bad(
    "anon key can read the otps table",
    "Run supabase/migrations/002_rls.sql — RLS is not enabled."
  );
}

// coupons is admin-only -> anon must read nothing.
const { data: couponRows, error: couponErr } = await anon.from("coupons").select("id").limit(1);
if (couponErr || (couponRows && couponRows.length === 0)) {
  ok("RLS blocks anonymous reads of coupons");
} else {
  bad("anon key can read the coupons table", "Run supabase/migrations/002_rls.sql.");
}

// products is public -> the query itself must succeed (0 rows is fine).
const { error: prodErr } = await anon.from("products").select("id").limit(1);
if (!prodErr) {
  ok("anon key can read published products");
} else {
  bad(`anon key cannot read products: ${prodErr.message}`, "Check the products SELECT policy.");
}

// --- summary -------------------------------------------------------------
console.log("");
if (failed) {
  console.log(`${red("Phase 1 incomplete.")} Fix the items above and re-run.\n`);
  process.exit(1);
}
console.log(`${green("Phase 1 verified.")} Schema and RLS are live — ready for Phase 2.\n`);
