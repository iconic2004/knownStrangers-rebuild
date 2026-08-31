-- Fix: OTP rate limiting counted rows that createOTP had already deleted.
--
-- createOTP clears the previous unconsumed code before inserting a new one
-- (enforced by idx_otps_one_live_per_email). So counting rows in `otps` to
-- rate limit never sees more than 1, and the limit never triggered.
--
-- Send attempts need their own append-only log, independent of the
-- lifecycle of the codes themselves.

create table if not exists public.otp_sends (
  id         uuid primary key default gen_random_uuid(),
  email      text not null,
  ip         text,
  created_at timestamptz not null default now()
);

-- The rate-limit query: recent sends for one email.
create index if not exists idx_otp_sends_email_created
  on public.otp_sends (email, created_at desc);

-- Server-side only, like otps.
revoke all on public.otp_sends from anon, authenticated;
grant all on public.otp_sends to service_role;

alter table public.otp_sends enable row level security;

-- Housekeeping: this table only matters for the last hour or so.
create or replace function public.purge_stale_otp_sends()
returns void
language sql
as $$
  delete from public.otp_sends where created_at < now() - interval '1 day';
$$;
