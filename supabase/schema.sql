-- Optional database setup. Run in your own Supabase project's SQL editor.
-- These tables record signups and messages. No email is sent by this schema.

create table if not exists public.mira_letters (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null default '' check (char_length(name) <= 80),
  email text not null check (char_length(email) <= 254 and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  consent boolean not null check (consent = true)
);
create unique index if not exists mira_letters_unique_email on public.mira_letters(lower(email));

create table if not exists public.mira_notes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(trim(name)) between 2 and 80),
  email text not null check (char_length(email) <= 254 and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  message text not null check (char_length(trim(message)) between 20 and 3000)
);

alter table public.mira_letters enable row level security;
alter table public.mira_notes enable row level security;

revoke all on public.mira_letters from anon, authenticated;
revoke all on public.mira_notes from anon, authenticated;
grant insert (name, email, consent) on public.mira_letters to anon, authenticated;
grant insert (name, email, message) on public.mira_notes to anon, authenticated;

drop policy if exists "Readers can record their own signup" on public.mira_letters;
create policy "Readers can record their own signup" on public.mira_letters
  for insert to anon, authenticated
  with check (consent = true and email = lower(trim(email)));

drop policy if exists "Readers can leave a message" on public.mira_notes;
create policy "Readers can leave a message" on public.mira_notes
  for insert to anon, authenticated
  with check (email = lower(trim(email)));

-- No public SELECT, UPDATE or DELETE policies are created. Read records using
-- the owner's Supabase dashboard or a separately authenticated server/admin tool.
