-- Known Strangers — Phase 1 Row Level Security
-- Run AFTER 001_schema.sql, in: Supabase Dashboard -> SQL Editor
--
-- Model:
--   * anon key   -> subject to every policy below
--   * service key -> bypasses RLS entirely (used by admin route handlers)
--
-- Because admin writes go through route handlers using the service role,
-- the policies here deliberately grant NO write access to the anon key on
-- catalog tables. That keeps the browser-facing surface read-only.

-- ============================================================
-- Helper: is the current user an admin?
-- SECURITY DEFINER so it can read public.users without recursing
-- through that table's own RLS policies.
-- ============================================================
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select coalesce(
    (select u.is_admin from public.users u where u.id = auth.uid()),
    false
  );
$$;

-- ============================================================
-- Enable RLS everywhere
-- ============================================================
alter table public.users               enable row level security;
alter table public.otps                enable row level security;
alter table public.products            enable row level security;
alter table public.product_images      enable row level security;
alter table public.product_sizes       enable row level security;
alter table public.collections         enable row level security;
alter table public.product_collections enable row level security;
alter table public.orders              enable row level security;
alter table public.order_items         enable row level security;
alter table public.order_timeline      enable row level security;
alter table public.addresses           enable row level security;
alter table public.wishlist            enable row level security;
alter table public.carts               enable row level security;
alter table public.coupons             enable row level security;
alter table public.reviews             enable row level security;
alter table public.site_content        enable row level security;
alter table public.settings            enable row level security;
alter table public.media               enable row level security;

-- ============================================================
-- users — read/update yourself; admins see everyone
-- ============================================================
drop policy if exists users_select_self on public.users;
create policy users_select_self on public.users
  for select using (auth.uid() = id or public.is_admin());

drop policy if exists users_update_self on public.users;
create policy users_update_self on public.users
  for update using (auth.uid() = id) with check (auth.uid() = id);

-- ============================================================
-- otps — no client access at all. Only the service role touches this.
-- RLS is on with zero policies, so every anon/authenticated query
-- returns nothing.
-- ============================================================

-- ============================================================
-- Catalog — world-readable, admin-writable.
-- Published products only for the public; admins see drafts too.
-- ============================================================
drop policy if exists products_select_public on public.products;
create policy products_select_public on public.products
  for select using (status = 'published' or public.is_admin());

drop policy if exists product_images_select_public on public.product_images;
create policy product_images_select_public on public.product_images
  for select using (true);

drop policy if exists product_sizes_select_public on public.product_sizes;
create policy product_sizes_select_public on public.product_sizes
  for select using (true);

drop policy if exists collections_select_public on public.collections;
create policy collections_select_public on public.collections
  for select using (true);

drop policy if exists product_collections_select_public on public.product_collections;
create policy product_collections_select_public on public.product_collections
  for select using (true);

-- ============================================================
-- orders — you see your own; admins see all.
-- Creation goes through a route handler (service role) so it can
-- validate prices server-side; no client INSERT policy on purpose.
-- ============================================================
drop policy if exists orders_select_own on public.orders;
create policy orders_select_own on public.orders
  for select using (auth.uid() = user_id or public.is_admin());

drop policy if exists order_items_select_own on public.order_items;
create policy order_items_select_own on public.order_items
  for select using (
    exists (
      select 1 from public.orders o
      where o.id = order_items.order_id
        and (o.user_id = auth.uid() or public.is_admin())
    )
  );

drop policy if exists order_timeline_select_own on public.order_timeline;
create policy order_timeline_select_own on public.order_timeline
  for select using (
    exists (
      select 1 from public.orders o
      where o.id = order_timeline.order_id
        and (o.user_id = auth.uid() or public.is_admin())
    )
  );

-- ============================================================
-- addresses — fully owned by the user
-- ============================================================
drop policy if exists addresses_select_own on public.addresses;
create policy addresses_select_own on public.addresses
  for select using (auth.uid() = user_id or public.is_admin());

drop policy if exists addresses_insert_own on public.addresses;
create policy addresses_insert_own on public.addresses
  for insert with check (auth.uid() = user_id);

drop policy if exists addresses_update_own on public.addresses;
create policy addresses_update_own on public.addresses
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists addresses_delete_own on public.addresses;
create policy addresses_delete_own on public.addresses
  for delete using (auth.uid() = user_id);

-- ============================================================
-- wishlist — fully owned by the user
-- ============================================================
drop policy if exists wishlist_select_own on public.wishlist;
create policy wishlist_select_own on public.wishlist
  for select using (auth.uid() = user_id);

drop policy if exists wishlist_insert_own on public.wishlist;
create policy wishlist_insert_own on public.wishlist
  for insert with check (auth.uid() = user_id);

drop policy if exists wishlist_delete_own on public.wishlist;
create policy wishlist_delete_own on public.wishlist
  for delete using (auth.uid() = user_id);

-- ============================================================
-- carts — fully owned by the user
-- ============================================================
drop policy if exists carts_select_own on public.carts;
create policy carts_select_own on public.carts
  for select using (auth.uid() = user_id);

drop policy if exists carts_insert_own on public.carts;
create policy carts_insert_own on public.carts
  for insert with check (auth.uid() = user_id);

drop policy if exists carts_update_own on public.carts;
create policy carts_update_own on public.carts
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists carts_delete_own on public.carts;
create policy carts_delete_own on public.carts
  for delete using (auth.uid() = user_id);

-- ============================================================
-- coupons — never expose the whole table to the browser.
-- Validation happens server-side via a route handler, so the anon key
-- cannot enumerate active codes. Admins can read them.
-- ============================================================
drop policy if exists coupons_select_admin on public.coupons;
create policy coupons_select_admin on public.coupons
  for select using (public.is_admin());

-- ============================================================
-- reviews — approved ones are public; users create their own
-- ============================================================
drop policy if exists reviews_select_approved on public.reviews;
create policy reviews_select_approved on public.reviews
  for select using (status = 'approved' or auth.uid() = user_id or public.is_admin());

drop policy if exists reviews_insert_own on public.reviews;
create policy reviews_insert_own on public.reviews
  for insert with check (auth.uid() = user_id);

-- ============================================================
-- site_content / settings / media — public read, admin write
-- ============================================================
drop policy if exists site_content_select_public on public.site_content;
create policy site_content_select_public on public.site_content
  for select using (true);

drop policy if exists settings_select_public on public.settings;
create policy settings_select_public on public.settings
  for select using (true);

drop policy if exists media_select_public on public.media;
create policy media_select_public on public.media
  for select using (true);
