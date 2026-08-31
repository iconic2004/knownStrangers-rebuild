-- ⚠️  DESTRUCTIVE — READ BEFORE RUNNING ⚠️
--
-- Drops every table this project uses, plus any pre-existing tables that
-- collided with them. All rows in these tables are permanently deleted.
--
-- Run this ONLY to rebuild a scratch database from nothing.
-- Never run it against a database holding real orders or customers.
--
-- It does NOT touch auth.users (your Supabase login accounts are safe).
--
-- Order matters: children before parents, so foreign keys don't block us.
-- CASCADE also clears dependent views/constraints from the old schema.

drop table if exists public.order_timeline    cascade;
drop table if exists public.order_items       cascade;
drop table if exists public.orders            cascade;

drop table if exists public.product_collections cascade;
drop table if exists public.product_images    cascade;
drop table if exists public.product_sizes     cascade;
drop table if exists public.reviews           cascade;
drop table if exists public.wishlist          cascade;
drop table if exists public.carts             cascade;
drop table if exists public.products          cascade;
drop table if exists public.collections       cascade;

drop table if exists public.addresses         cascade;
drop table if exists public.coupons           cascade;
drop table if exists public.media             cascade;
drop table if exists public.site_content      cascade;
drop table if exists public.settings          cascade;
drop table if exists public.otps              cascade;
drop table if exists public.users             cascade;

-- Sequence backing orders.order_number
drop sequence if exists public.order_number_seq cascade;

-- Helper functions, recreated by 001/002
drop function if exists public.set_updated_at() cascade;
drop function if exists public.is_admin()       cascade;
