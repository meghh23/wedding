-- Run this in Supabase SQL Editor to create the RSVP table

create table if not exists rsvps (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  guests integer not null default 1,
  status text not null check (status in ('Yes', 'No')),
  timestamp timestamptz not null default now()
);

create index if not exists rsvps_timestamp_idx on rsvps (timestamp desc);
create index if not exists rsvps_status_idx on rsvps (status);

alter table rsvps enable row level security;

-- Service role key bypasses RLS; no public policies needed for server-side API routes
