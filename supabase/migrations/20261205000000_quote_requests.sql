-- Quote requests from the website. Anonymous visitors may INSERT only; nobody can SELECT through the API.
-- DO NOT APPLY to a live project without the client's approval (brief: ask before applying migrations).

create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  locale text not null check (locale in ('fr', 'en')),
  service text check (service in ('upgrade', 'alarm', 'monitoring', 'cameras', 'smarthome', 'fire', 'access', 'unsure')),
  property_type text check (property_type in ('house', 'condo', 'business')),
  needs text[] not null default '{}'
    check (needs <@ array['intrusion', 'fire_co', 'water', 'cameras', 'smarthome', 'access', 'fire_ulc']::text[]),
  existing_panel_brand text
    check (existing_panel_brand in ('dsc', 'honeywell', 'paradox', 'interlogix', 'dmp', 'napco', 'unknown', 'none')),
  postal_code text not null check (postal_code ~* '^[ABCEGHJ-NPRSTVXY][0-9][ABCEGHJ-NPRSTV-Z] ?[0-9][ABCEGHJ-NPRSTV-Z][0-9]$'),
  name text not null check (char_length(name) between 1 and 200),
  phone text check (char_length(phone) <= 40),
  email text check (char_length(email) <= 254),
  message text check (char_length(message) <= 4000),
  config jsonb,
  source_page text check (char_length(source_page) <= 300),
  consent_at timestamptz not null,
  constraint quote_requests_contact check (phone is not null or email is not null)
);

comment on table public.quote_requests is 'Website quote requests. Personal information (Quebec Law 25): retention set by the client, see content/facts.json "retention".';

create index if not exists quote_requests_created_at_idx on public.quote_requests (created_at desc);

alter table public.quote_requests enable row level security;

-- Least privilege: anon can insert, nothing else. authenticated gets nothing via the API.
revoke all on public.quote_requests from anon, authenticated;
grant insert (locale, service, property_type, needs, existing_panel_brand, postal_code, name, phone, email, message, config, source_page, consent_at)
  on public.quote_requests to anon;

drop policy if exists "anon can insert quote requests" on public.quote_requests;
create policy "anon can insert quote requests"
  on public.quote_requests
  for insert
  to anon
  with check (consent_at is not null and consent_at <= now() + interval '5 minutes');

-- Retention (Law 25). Enable once the client confirms the period (proposed: 24 months).
-- Requires the pg_cron extension.
-- select cron.schedule('purge-quote-requests', '15 3 * * *',
--   $$delete from public.quote_requests where created_at < now() - interval '24 months'$$);
