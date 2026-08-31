-- Known Strangers — table privileges
-- Run AFTER 001_schema.sql and 002_rls.sql.
--
-- WHY THIS FILE EXISTS
-- Postgres has two independent permission layers, and both must pass:
--
--   1. GRANTs      — "may this role touch this table at all?"
--   2. RLS policies — "which ROWS of it may they see?"
--
-- 002_rls.sql only set up layer 2. When tables are created by `postgres`
-- over a direct connection (rather than through the dashboard), the anon
-- and service_role roles get no grants by default — so PostgREST reports
-- the tables as missing or "permission denied" no matter how permissive
-- the policies are. This file supplies layer 1.
--
-- service_role additionally bypasses RLS, which is what lets admin route
-- handlers write. anon stays read-only here; every write it might attempt
-- is still filtered by the policies in 002.

-- Let both roles resolve names in the public schema.
grant usage on schema public to anon, authenticated, service_role;

-- service_role: full access. RLS does not apply to it (BYPASSRLS).
grant all privileges on all tables    in schema public to service_role;
grant all privileges on all sequences in schema public to service_role;
grant all privileges on all functions in schema public to service_role;

-- anon / authenticated: reads only, still constrained by RLS policies.
grant select on all tables in schema public to anon, authenticated;

-- Writes users perform on their own rows, gated by the policies in 002.
grant insert, update, delete on public.addresses to authenticated;
grant insert, delete         on public.wishlist  to authenticated;
grant insert, update, delete on public.carts     to authenticated;
grant insert                 on public.reviews   to authenticated;
grant update                 on public.users     to authenticated;

-- Sequences backing any authenticated insert.
grant usage, select on all sequences in schema public to authenticated;

-- Apply the same defaults to tables created later, so a future migration
-- does not silently reintroduce the bug this file fixes.
alter default privileges in schema public
  grant all on tables to service_role;
alter default privileges in schema public
  grant all on sequences to service_role;
alter default privileges in schema public
  grant select on tables to anon, authenticated;

-- otps is server-only: revoke the blanket SELECT granted above.
-- It has RLS on with zero policies, so this is belt-and-braces.
revoke all on public.otps from anon, authenticated;

-- coupons must not be enumerable by the browser; validation happens
-- server-side. Admin reads go through service_role.
revoke all on public.coupons from anon, authenticated;
