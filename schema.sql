-- =====================================================================
-- Tuition Finder BD — Supabase schema
-- Run this in the Supabase SQL Editor (Project > SQL Editor > New query)
-- =====================================================================

-- Extensions
create extension if not exists "uuid-ossp";

-- -----------------------------------------------------------------------
-- 1. PROFILES TABLE
-- One row per authenticated user, keyed to auth.users(id).
-- -----------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text,
  district text,
  area text,
  avatar_url text,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now()
);

comment on table public.profiles is 'Public profile data for each authenticated user.';

-- -----------------------------------------------------------------------
-- 2. TUITIONS TABLE
-- One row per tuition post, created by a user.
-- -----------------------------------------------------------------------
create table if not exists public.tuitions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  subject text not null,
  class text not null,
  medium text not null,
  district text not null,
  area text not null,
  salary integer not null check (salary > 0),
  days_per_week integer not null check (days_per_week between 1 and 7),
  student_gender text not null default 'Any' check (student_gender in ('Male', 'Female', 'Any')),
  description text not null,
  contact_number text not null,
  whatsapp_number text not null,
  status text not null default 'open' check (status in ('open', 'closed')),
  created_at timestamptz not null default now()
);

comment on table public.tuitions is 'Tuition posts created by teachers/guardians.';

-- Helpful indexes for search & filtering
create index if not exists tuitions_status_idx on public.tuitions (status);
create index if not exists tuitions_district_idx on public.tuitions (district);
create index if not exists tuitions_subject_idx on public.tuitions (subject);
create index if not exists tuitions_created_at_idx on public.tuitions (created_at desc);
create index if not exists tuitions_user_id_idx on public.tuitions (user_id);

-- -----------------------------------------------------------------------
-- 3. ROW LEVEL SECURITY
-- -----------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.tuitions enable row level security;

-- Helper: is the current user an admin?
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- ---- profiles policies ----

-- Anyone (incl. anonymous) can read basic profile info — needed to show
-- poster names on tuition cards, and so users can see their own profile.
create policy "Profiles are viewable by everyone"
  on public.profiles for select
  using (true);

-- A user can insert only their own profile row (id must equal auth.uid()).
create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- A user can update only their own profile; admins can update any profile.
create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id or public.is_admin())
  with check (auth.uid() = id or public.is_admin());

-- Only admins can delete a profile (used from the Admin Panel).
create policy "Admins can delete profiles"
  on public.profiles for delete
  using (public.is_admin());

-- ---- tuitions policies ----

-- Everyone can view open tuitions; owners and admins can view their own
-- (including closed) posts too.
create policy "Open tuitions are viewable by everyone"
  on public.tuitions for select
  using (status = 'open' or auth.uid() = user_id or public.is_admin());

-- Only authenticated users can create a post, and only under their own id.
create policy "Authenticated users can create tuitions"
  on public.tuitions for insert
  with check (auth.uid() = user_id);

-- Only the owner (or an admin) can update a post.
create policy "Owners and admins can update tuitions"
  on public.tuitions for update
  using (auth.uid() = user_id or public.is_admin())
  with check (auth.uid() = user_id or public.is_admin());

-- Only the owner (or an admin) can delete a post.
create policy "Owners and admins can delete tuitions"
  on public.tuitions for delete
  using (auth.uid() = user_id or public.is_admin());

-- -----------------------------------------------------------------------
-- 4. STORAGE — avatars bucket for profile photos
-- -----------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

create policy "Avatar images are publicly accessible"
  on storage.objects for select
  using (bucket_id = 'avatars');

create policy "Users can upload their own avatar"
  on storage.objects for insert
  with check (bucket_id = 'avatars' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "Users can update their own avatar"
  on storage.objects for update
  using (bucket_id = 'avatars' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "Users can delete their own avatar"
  on storage.objects for delete
  using (bucket_id = 'avatars' and auth.uid()::text = (storage.foldername(name))[1]);

-- -----------------------------------------------------------------------
-- 5. MAKE YOURSELF AN ADMIN (run manually after you sign up)
-- -----------------------------------------------------------------------
-- update public.profiles set role = 'admin' where id = '<your-user-uuid>';
