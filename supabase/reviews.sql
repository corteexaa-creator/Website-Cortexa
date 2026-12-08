-- Run this once in Supabase: Dashboard > SQL Editor > New query > paste > Run

create table if not exists public.reviews (
  id         bigint generated always as identity primary key,
  name       text not null check (char_length(name) between 1 and 60),
  rating     int  not null check (rating between 1 and 5),
  comment    text not null check (char_length(comment) between 10 and 1000),
  created_at timestamptz not null default now()
);

alter table public.reviews enable row level security;

-- Table privileges (newer Supabase projects don't grant these automatically)
grant select, insert on public.reviews to anon, authenticated;

-- Anyone can read reviews
create policy "Public can read reviews"
  on public.reviews for select
  to anon
  using (true);

-- Anyone can add a review (but not edit or delete)
create policy "Public can add reviews"
  on public.reviews for insert
  to anon
  with check (true);
