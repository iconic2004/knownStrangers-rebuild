-- Diagnostic only — creates nothing, changes nothing.
-- Run in the Supabase SQL Editor to see what is currently in the database.

-- 1. Every table in the public schema, with its live row count.
select
  c.relname as table_name,
  c.reltuples::bigint as approx_rows
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relkind = 'r'
order by c.relname;

-- 2. Columns of any existing products table (empty result if absent).
select column_name, data_type, is_nullable
from information_schema.columns
where table_schema = 'public' and table_name = 'products'
order by ordinal_position;
