-- Known Strangers — Phase 1 schema
-- Run in: Supabase Dashboard -> SQL Editor -> New query
-- Safe to re-run: every statement is guarded.
--
-- If a table below already exists with a DIFFERENT shape, `create table
-- if not exists` would silently skip it and then fail confusingly on a
-- later index. The guard below stops that: it aborts up front with a
-- clear message telling you to run 000_reset.sql first.

do $$
declare
  conflicting text;
begin
  select string_agg(c.rel, ', ')
    into conflicting
  from (values
    ('products', 'featured'),
    ('orders', 'order_number'),
    ('users', 'is_admin')
  ) as c(rel, col)
  where to_regclass('public.' || c.rel) is not null
    and not exists (
      select 1 from information_schema.columns
      where table_schema = 'public'
        and table_name = c.rel
        and column_name = c.col
    );

  if conflicting is not null then
    raise exception
      'Table(s) [%] already exist with an incompatible shape. Run 000_reset.sql first (DESTRUCTIVE), or reconcile by hand.',
      conflicting;
  end if;
end $$;

-- ============================================================
-- Shared helper: keep updated_at fresh on every UPDATE
-- ============================================================
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ============================================================
-- users
-- Mirrors auth.users. id references the Supabase auth row so
-- RLS can compare against auth.uid() directly.
-- ============================================================
create table if not exists public.users (
  id          uuid primary key references auth.users(id) on delete cascade,
  email       text unique not null,
  name        text,
  phone       text,
  avatar_url  text,
  gender      text,
  is_admin    boolean not null default false,
  notes       text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists idx_users_email on public.users (email);

drop trigger if exists trg_users_updated_at on public.users;
create trigger trg_users_updated_at
  before update on public.users
  for each row execute function public.set_updated_at();

-- ============================================================
-- otps — short-lived email login codes. Server-side only.
-- ============================================================
create table if not exists public.otps (
  id          uuid primary key default gen_random_uuid(),
  email       text not null,
  otp_hash    text not null,
  expires_at  timestamptz not null,
  consumed_at timestamptz,
  attempts    smallint not null default 0,
  created_at  timestamptz not null default now()
);

create index if not exists idx_otps_email on public.otps (email);
create index if not exists idx_otps_expires_at on public.otps (expires_at);

-- ============================================================
-- collections
-- ============================================================
create table if not exists public.collections (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  name        text not null,
  description text,
  image       text,
  featured    boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists idx_collections_slug on public.collections (slug);

drop trigger if exists trg_collections_updated_at on public.collections;
create trigger trg_collections_updated_at
  before update on public.collections
  for each row execute function public.set_updated_at();

-- ============================================================
-- products
-- Prices are stored in paise-free whole rupees (integers), matching
-- the existing cmsStore data. details/washcare/shipping/tags are
-- short string lists, kept as text[] rather than child tables.
-- ============================================================
create table if not exists public.products (
  id              uuid primary key default gen_random_uuid(),
  slug            text unique not null,
  name            text not null,
  price           integer not null check (price >= 0),
  compare_price   integer check (compare_price >= 0),
  category        text,
  badge           text,
  stock           integer not null default 0 check (stock >= 0),
  featured        boolean not null default false,
  status          text not null default 'published'
                    check (status in ('published', 'draft', 'archived')),
  display_order   integer not null default 0,
  description     text,
  details         text[] not null default '{}',
  washcare        text[] not null default '{}',
  shipping        text[] not null default '{}',
  tags            text[] not null default '{}',
  sku             text unique,
  seo_title       text,
  seo_description text,
  seo_keywords    text,
  og_image        text,
  canonical_url   text,
  meta_robots     text default 'index, follow',
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists idx_products_slug on public.products (slug);
create index if not exists idx_products_category on public.products (category);
create index if not exists idx_products_status on public.products (status);
create index if not exists idx_products_display_order on public.products (display_order);
create index if not exists idx_products_featured on public.products (featured) where featured;

drop trigger if exists trg_products_updated_at on public.products;
create trigger trg_products_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

-- ============================================================
-- product_images — ordered gallery, first row is the thumbnail
-- ============================================================
create table if not exists public.product_images (
  id            uuid primary key default gen_random_uuid(),
  product_id    uuid not null references public.products(id) on delete cascade,
  url           text not null,
  display_order integer not null default 0,
  created_at    timestamptz not null default now()
);

create index if not exists idx_product_images_product
  on public.product_images (product_id, display_order);

-- ============================================================
-- product_sizes — per-size stock; products.stock is the sum
-- ============================================================
create table if not exists public.product_sizes (
  id         uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  name       text not null,
  stock      integer not null default 0 check (stock >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (product_id, name)
);

create index if not exists idx_product_sizes_product on public.product_sizes (product_id);

drop trigger if exists trg_product_sizes_updated_at on public.product_sizes;
create trigger trg_product_sizes_updated_at
  before update on public.product_sizes
  for each row execute function public.set_updated_at();

-- ============================================================
-- product_collections — many-to-many join
-- ============================================================
create table if not exists public.product_collections (
  product_id    uuid not null references public.products(id) on delete cascade,
  collection_id uuid not null references public.collections(id) on delete cascade,
  primary key (product_id, collection_id)
);

create index if not exists idx_product_collections_collection
  on public.product_collections (collection_id);

-- ============================================================
-- addresses
-- ============================================================
create table if not exists public.addresses (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.users(id) on delete cascade,
  label       text,
  name        text not null,
  phone       text,
  street      text not null,
  city        text not null,
  state       text not null,
  pincode     text not null,
  country     text not null default 'India',
  is_default  boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists idx_addresses_user on public.addresses (user_id);
-- At most one default address per user.
create unique index if not exists idx_addresses_one_default
  on public.addresses (user_id) where is_default;

drop trigger if exists trg_addresses_updated_at on public.addresses;
create trigger trg_addresses_updated_at
  before update on public.addresses
  for each row execute function public.set_updated_at();

-- ============================================================
-- coupons
-- ============================================================
create table if not exists public.coupons (
  id              uuid primary key default gen_random_uuid(),
  code            text unique not null,
  type            text not null check (type in ('percentage', 'fixed')),
  discount_value  integer not null check (discount_value > 0),
  min_order_value integer not null default 0 check (min_order_value >= 0),
  expiry          date,
  usage_limit     integer check (usage_limit > 0),
  usage_count     integer not null default 0 check (usage_count >= 0),
  active          boolean not null default true,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists idx_coupons_code on public.coupons (code);

drop trigger if exists trg_coupons_updated_at on public.coupons;
create trigger trg_coupons_updated_at
  before update on public.coupons
  for each row execute function public.set_updated_at();

-- ============================================================
-- orders
-- Human-readable order_number (ORD-1092) kept alongside the uuid.
-- customer_* and shipping_* are snapshots: an order must still read
-- correctly after the user edits their profile or deletes an address.
-- ============================================================
create sequence if not exists public.order_number_seq start 1093;

create table if not exists public.orders (
  id                uuid primary key default gen_random_uuid(),
  order_number      text unique not null
                      default 'ORD-' || nextval('public.order_number_seq'),
  user_id           uuid references public.users(id) on delete set null,

  customer_name     text not null,
  customer_email    text not null,
  customer_phone    text,

  shipping_street   text not null,
  shipping_city     text not null,
  shipping_state    text not null,
  shipping_pincode  text not null,
  shipping_country  text not null default 'India',

  subtotal          integer not null check (subtotal >= 0),
  delivery_charges  integer not null default 0 check (delivery_charges >= 0),
  discount_amount   integer not null default 0 check (discount_amount >= 0),
  total_amount      integer not null check (total_amount >= 0),
  coupon_code       text,

  payment_status    text not null default 'Pending'
                      check (payment_status in ('Pending', 'Paid', 'Refunded', 'Failed')),
  shipping_status   text not null default 'Pending'
                      check (shipping_status in ('Pending', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Cancelled')),
  tracking_number   text,

  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create index if not exists idx_orders_user on public.orders (user_id);
create index if not exists idx_orders_email on public.orders (customer_email);
create index if not exists idx_orders_created_at on public.orders (created_at desc);
create index if not exists idx_orders_shipping_status on public.orders (shipping_status);

drop trigger if exists trg_orders_updated_at on public.orders;
create trigger trg_orders_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();

-- ============================================================
-- order_items — name/price/image snapshotted at purchase time
-- ============================================================
create table if not exists public.order_items (
  id           uuid primary key default gen_random_uuid(),
  order_id     uuid not null references public.orders(id) on delete cascade,
  product_id   uuid references public.products(id) on delete set null,
  name         text not null,
  image        text,
  size         text,
  price        integer not null check (price >= 0),
  quantity     integer not null check (quantity > 0),
  created_at   timestamptz not null default now()
);

create index if not exists idx_order_items_order on public.order_items (order_id);
create index if not exists idx_order_items_product on public.order_items (product_id);

-- ============================================================
-- order_timeline — append-only status history
-- ============================================================
create table if not exists public.order_timeline (
  id         uuid primary key default gen_random_uuid(),
  order_id   uuid not null references public.orders(id) on delete cascade,
  status     text not null,
  note       text,
  created_at timestamptz not null default now()
);

create index if not exists idx_order_timeline_order
  on public.order_timeline (order_id, created_at);

-- ============================================================
-- wishlist
-- ============================================================
create table if not exists public.wishlist (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references public.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

create index if not exists idx_wishlist_user on public.wishlist (user_id);

-- ============================================================
-- carts — server-side cart so it survives across devices
-- ============================================================
create table if not exists public.carts (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references public.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  size       text,
  quantity   integer not null default 1 check (quantity > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, product_id, size)
);

create index if not exists idx_carts_user on public.carts (user_id);

drop trigger if exists trg_carts_updated_at on public.carts;
create trigger trg_carts_updated_at
  before update on public.carts
  for each row execute function public.set_updated_at();

-- ============================================================
-- reviews
-- ============================================================
create table if not exists public.reviews (
  id            uuid primary key default gen_random_uuid(),
  product_id    uuid not null references public.products(id) on delete cascade,
  user_id       uuid references public.users(id) on delete set null,
  customer_name text not null,
  rating        smallint not null check (rating between 1 and 5),
  comment       text,
  status        text not null default 'pending'
                  check (status in ('pending', 'approved', 'rejected')),
  featured      boolean not null default false,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists idx_reviews_product on public.reviews (product_id);
create index if not exists idx_reviews_status on public.reviews (status);

drop trigger if exists trg_reviews_updated_at on public.reviews;
create trigger trg_reviews_updated_at
  before update on public.reviews
  for each row execute function public.set_updated_at();

-- ============================================================
-- site_content / settings — single-row key/value JSON stores.
-- The existing siteContent and settings blobs are deeply nested and
-- edited wholesale by the admin CMS, so JSONB beats rigid columns.
-- ============================================================
create table if not exists public.site_content (
  key        text primary key,
  value      jsonb not null default '{}',
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_site_content_updated_at on public.site_content;
create trigger trg_site_content_updated_at
  before update on public.site_content
  for each row execute function public.set_updated_at();

create table if not exists public.settings (
  key        text primary key,
  value      jsonb not null default '{}',
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_settings_updated_at on public.settings;
create trigger trg_settings_updated_at
  before update on public.settings
  for each row execute function public.set_updated_at();

-- ============================================================
-- media
-- ============================================================
create table if not exists public.media (
  id          uuid primary key default gen_random_uuid(),
  filename    text not null,
  url         text not null,
  size_bytes  bigint,
  mime_type   text,
  uploaded_at timestamptz not null default now()
);

create index if not exists idx_media_uploaded_at on public.media (uploaded_at desc);
