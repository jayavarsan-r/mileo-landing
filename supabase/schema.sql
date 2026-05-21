-- Run this in your Supabase SQL editor

create table if not exists waitlist (
  id uuid default gen_random_uuid() primary key,
  email text unique not null,
  created_at timestamptz default now(),
  source text default 'landing_page'
);

create table if not exists click_events (
  id uuid default gen_random_uuid() primary key,
  event_type text not null,
  created_at timestamptz default now()
);

-- Allow anonymous inserts (signups and click tracking)
alter table waitlist enable row level security;
alter table click_events enable row level security;

create policy "allow_public_insert_waitlist"
  on waitlist for insert to anon with check (true);

create policy "allow_public_insert_clicks"
  on click_events for insert to anon with check (true);

-- Block public reads (only service role / admin can read)
create policy "block_public_select_waitlist"
  on waitlist for select to anon using (false);

create policy "block_public_select_clicks"
  on click_events for select to anon using (false);
