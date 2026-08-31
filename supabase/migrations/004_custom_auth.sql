-- Known Strangers — switch to custom (self-issued JWT) auth
-- Run AFTER 003_grants.sql.
--
-- WHY
-- 002_rls.sql was written for Supabase Auth: its policies compare against
-- auth.uid(), which reads a JWT that Supabase itself signs. We are issuing
-- our own tokens instead, so auth.uid() is always NULL and every one of
-- those policies would deny unconditionally — a silent, total lockout.
--
-- THE MODEL INSTEAD
-- All user-scoped access goes through Next.js route handlers that verify our
-- JWT and then query with the service_role key (which bypasses RLS). Ownership
-- is enforced in the route handler, not the database.
--
-- That makes the anon key read-only for public catalog data and nothing else.
-- RLS stays ENABLED everywhere as defence in depth: if the anon key ever leaks,
-- it still cannot reach a single order, address, cart or user row.

-- ============================================================
-- 1. users no longer references auth.users
--    We manage identities ourselves, so id is a plain uuid.
-- ============================================================
alter table public.users
  drop constraint if exists users_id_fkey;

alter table public.users
  alter column id set default gen_random_uuid();

-- Password is not used (OTP-only login), but keep a slot so a future
-- password flow does not need a migration.
alter table public.users
  add column if not exists password_hash text;

-- Track last login for support/debugging.
alter table public.users
  add column if not exists last_login_at timestamptz;

-- ============================================================
-- 2. Drop every auth.uid()-based policy.
--    They cannot work without Supabase Auth and would only mislead
--    whoever reads this schema next.
-- ============================================================
drop policy if exists users_select_self          on public.users;
drop policy if exists users_update_self          on public.users;
drop policy if exists orders_select_own          on public.orders;
drop policy if exists order_items_select_own     on public.order_items;
drop policy if exists order_timeline_select_own  on public.order_timeline;
drop policy if exists addresses_select_own       on public.addresses;
drop policy if exists addresses_insert_own       on public.addresses;
drop policy if exists addresses_update_own       on public.addresses;
drop policy if exists addresses_delete_own       on public.addresses;
drop policy if exists wishlist_select_own        on public.wishlist;
drop policy if exists wishlist_insert_own        on public.wishlist;
drop policy if exists wishlist_delete_own        on public.wishlist;
drop policy if exists carts_select_own           on public.carts;
drop policy if exists carts_insert_own           on public.carts;
drop policy if exists carts_update_own           on public.carts;
drop policy if exists carts_delete_own           on public.carts;
drop policy if exists reviews_insert_own         on public.reviews;
drop policy if exists reviews_select_approved    on public.reviews;
drop policy if exists coupons_select_admin       on public.coupons;

-- products_select_public used is_admin(), which also depended on auth.uid().
drop policy if exists products_select_public     on public.products;

drop function if exists public.is_admin() cascade;

-- ============================================================
-- 3. Public catalog stays readable by the anon key.
--    Only published products — drafts are admin-only, and admin reads
--    go through service_role.
-- ============================================================
create policy products_select_published on public.products
  for select using (status = 'published');

-- Approved reviews are public; everything else is server-side.
drop policy if exists reviews_select_public on public.reviews;
create policy reviews_select_public on public.reviews
  for select using (status = 'approved');

-- ============================================================
-- 4. Revoke anon/authenticated access to every private table.
--    With no policies AND no grants, these are unreachable except
--    via service_role. Belt and braces.
-- ============================================================
revoke all on public.users          from anon, authenticated;
revoke all on public.orders         from anon, authenticated;
revoke all on public.order_items    from anon, authenticated;
revoke all on public.order_timeline from anon, authenticated;
revoke all on public.addresses      from anon, authenticated;
revoke all on public.wishlist       from anon, authenticated;
revoke all on public.carts          from anon, authenticated;
revoke all on public.otps           from anon, authenticated;
revoke all on public.coupons        from anon, authenticated;

-- The "authenticated" role is meaningless in this model — nothing ever
-- authenticates to Postgres as a user. Strip its write grants from 003.
revoke insert, update, delete on public.addresses from authenticated;
revoke insert, delete         on public.wishlist  from authenticated;
revoke insert, update, delete on public.carts     from authenticated;
revoke insert                 on public.reviews   from authenticated;
revoke update                 on public.users     from authenticated;

-- ============================================================
-- 5. OTP hygiene
-- ============================================================

-- One live OTP per email: re-requesting a code invalidates the previous one.
create unique index if not exists idx_otps_one_live_per_email
  on public.otps (email)
  where consumed_at is null;

-- Rate limiting looks up recent sends per email.
create index if not exists idx_otps_email_created
  on public.otps (email, created_at desc);

-- Housekeeping: drop rows that are consumed or long expired.
create or replace function public.purge_stale_otps()
returns void
language sql
as $$
  delete from public.otps
  where consumed_at is not null
     or expires_at < now() - interval '1 day';
$$;
