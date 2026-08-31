/**
 * Run SQL against the project's Supabase database from the terminal.
 *
 *   node scripts/sql.mjs "select * from products limit 5"
 *   node scripts/sql.mjs --file supabase/migrations/001_schema.sql
 *
 * Uses the direct Postgres connection, so it can run DDL (create table,
 * policies) — not just the REST API. Requires SUPABASE_DB_URL in .env.local.
 */
import { readFileSync } from "node:fs";
import postgres from "postgres";

function loadEnv(path = ".env.local") {
  let raw;
  try {
    raw = readFileSync(path, "utf8");
  } catch {
    console.error(`${path} not found.`);
    process.exit(1);
  }
  for (const line of raw.split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const i = t.indexOf("=");
    if (i === -1) continue;
    const key = t.slice(0, i).trim();
    let val = t.slice(i + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnv();

const dbUrl = process.env.SUPABASE_DB_URL;
if (!dbUrl) {
  console.error(
    "\nMissing SUPABASE_DB_URL in .env.local.\n\n" +
      "Get it from: Supabase Dashboard -> Connect (top bar) -> Session pooler\n" +
      "Format: postgresql://postgres.<ref>:<DB-PASSWORD>@<host>:5432/postgres\n\n" +
      "That is your database password (set when you created the project),\n" +
      "not an API key.\n"
  );
  process.exit(1);
}

const args = process.argv.slice(2);
let query;

if (args[0] === "--file" || args[0] === "-f") {
  if (!args[1]) {
    console.error("Usage: node scripts/sql.mjs --file <path.sql>");
    process.exit(1);
  }
  query = readFileSync(args[1], "utf8");
  console.log(`\nRunning ${args[1]} (${query.length} bytes)\n`);
} else {
  query = args.join(" ");
  if (!query.trim()) {
    console.error('Usage: node scripts/sql.mjs "select 1"');
    process.exit(1);
  }
}

const sql = postgres(dbUrl, {
  max: 1,
  idle_timeout: 5,
  connect_timeout: 15,
  onnotice: (n) => console.log(`NOTICE: ${n.message}`),
});

try {
  // simple:true allows multi-statement scripts (whole migration files).
  const result = await sql.unsafe(query, [], { prepare: false });

  if (Array.isArray(result) && result.length > 0) {
    console.table(result.slice(0, 100));
    if (result.length > 100) console.log(`... ${result.length - 100} more rows`);
    console.log(`\n${result.length} row(s)`);
  } else {
    console.log("OK — statement completed, no rows returned.");
  }
} catch (err) {
  console.error(`\n\x1b[31mSQL ERROR\x1b[0m  ${err.message}`);
  if (err.position) console.error(`position: ${err.position}`);
  if (err.hint) console.error(`hint: ${err.hint}`);
  if (err.detail) console.error(`detail: ${err.detail}`);
  process.exitCode = 1;
} finally {
  await sql.end();
}
