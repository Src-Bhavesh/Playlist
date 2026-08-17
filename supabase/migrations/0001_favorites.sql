-- Run this in the Supabase SQL Editor (or via `supabase db push` if you
-- use the CLI) for project srbuwvzsrxlothnfzqft. It creates the table
-- that backs per-user favorites and locks it down with Row Level
-- Security so a user can only ever read or write their own rows —
-- this is what makes it safe to query from the browser with the
-- public anon key instead of the service_role key.

create table if not exists public.favorites (
  user_id     uuid references auth.users(id) on delete cascade not null,
  playlist_id integer not null,
  created_at  timestamptz not null default now(),
  primary key (user_id, playlist_id)
);

alter table public.favorites enable row level security;

create policy "Users can view their own favorites"
  on public.favorites for select
  using (auth.uid() = user_id);

create policy "Users can add their own favorites"
  on public.favorites for insert
  with check (auth.uid() = user_id);

create policy "Users can remove their own favorites"
  on public.favorites for delete
  using (auth.uid() = user_id);

-- Optional but recommended: index for fast "give me this user's
-- favorites" lookups (the primary key already covers this, but an
-- explicit index makes the intent clear as the table grows).
create index if not exists favorites_user_id_idx on public.favorites (user_id);
