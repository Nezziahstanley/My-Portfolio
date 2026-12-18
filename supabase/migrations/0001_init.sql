-- ============================================================
-- Vincent Stanley Azubuike — Portfolio schema
-- ============================================================

create extension if not exists "pgcrypto";

-- ------------------------------------------------------------
-- profiles
-- ------------------------------------------------------------
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  role text not null default 'viewer' check (role in ('admin','viewer')),
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Helper: is_admin() reads a row in profiles flagged admin
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from profiles where id = auth.uid() and role = 'admin');
$$;

-- ------------------------------------------------------------
-- Content tables
-- ------------------------------------------------------------
create table if not exists project_categories (
  id serial primary key,
  name text not null unique,
  slug text not null unique
);

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text not null default '',
  category_id int references project_categories(id) on delete set null,
  technologies text[] not null default '{}',
  status text not null default 'draft'
    check (status in ('draft','published','in_development')),
  is_featured boolean not null default false,
  live_url text,
  repo_url text,
  image_url text,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists skill_categories (
  id serial primary key,
  name text not null unique,
  sort_order int not null default 0
);

create table if not exists skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category_id int references skill_categories(id) on delete cascade,
  level text not null default 'working'
    check (level in ('foundational','working','strong')),
  sort_order int not null default 0
);

create table if not exists experiences (
  id uuid primary key default gen_random_uuid(),
  role text not null,
  organization text not null,
  start_date text not null,
  end_date text,
  description text not null default '',
  bullets text[] not null default '{}',
  sort_order int not null default 0
);

create table if not exists education (
  id uuid primary key default gen_random_uuid(),
  qualification text not null,
  institution text not null,
  period text not null,
  details text not null default '',
  sort_order int not null default 0
);

create table if not exists certifications (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  issuer text,
  issued_date text,
  file_url text,
  image_url text,
  sort_order int not null default 0
);

create table if not exists awards (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  awarded_date text,
  image_url text,
  file_url text,
  sort_order int not null default 0
);

create table if not exists services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  features text[] not null default '{}',
  sort_order int not null default 0
);

create table if not exists gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  category text not null default 'General',
  image_url text not null,
  is_featured boolean not null default false,
  is_placeholder boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  subject text not null,
  service text,
  message text not null check (char_length(message) between 10 and 5000),
  status text not null default 'new' check (status in ('new','read','archived','spam')),
  created_at timestamptz not null default now()
);

create table if not exists site_settings (
  id int primary key default 1 check (id = 1),
  headline text not null default '',
  intro text not null default '',
  profile_photo_url text,
  email text not null default '',
  linkedin_url text,
  github_url text,
  stc_url text,
  location text,
  cv_url text,
  availability_status text not null default 'unknown'
    check (availability_status in ('unknown','available','unavailable')),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- Indexes
-- ------------------------------------------------------------
create index if not exists idx_projects_status on projects (status);
create index if not exists idx_projects_category on projects (category_id);
create index if not exists idx_contact_status_created on contact_messages (status, created_at desc);
create index if not exists idx_gallery_category on gallery_items (category);

-- ------------------------------------------------------------
-- Enable Row Level Security
-- ------------------------------------------------------------
alter table profiles enable row level security;
alter table projects enable row level security;
alter table project_categories enable row level security;
alter table skills enable row level security;
alter table skill_categories enable row level security;
alter table experiences enable row level security;
alter table education enable row level security;
alter table certifications enable row level security;
alter table awards enable row level security;
alter table services enable row level security;
alter table gallery_items enable row level security;
alter table contact_messages enable row level security;
alter table site_settings enable row level security;

-- ------------------------------------------------------------
-- Public read policies
-- ------------------------------------------------------------
drop policy if exists "public read projects" on projects;
create policy "public read projects" on projects for select
  using (status in ('published','in_development'));

drop policy if exists "public read project_categories" on project_categories;
create policy "public read project_categories" on project_categories for select using (true);

drop policy if exists "public read skills" on skills;
create policy "public read skills" on skills for select using (true);

drop policy if exists "public read skill_categories" on skill_categories;
create policy "public read skill_categories" on skill_categories for select using (true);

drop policy if exists "public read experiences" on experiences;
create policy "public read experiences" on experiences for select using (true);

drop policy if exists "public read education" on education;
create policy "public read education" on education for select using (true);

drop policy if exists "public read certifications" on certifications;
create policy "public read certifications" on certifications for select using (true);

drop policy if exists "public read awards" on awards;
create policy "public read awards" on awards for select using (true);

drop policy if exists "public read services" on services;
create policy "public read services" on services for select using (true);

drop policy if exists "public read gallery" on gallery_items;
create policy "public read gallery" on gallery_items for select using (true);

drop policy if exists "public read settings" on site_settings;
create policy "public read settings" on site_settings for select using (true);

-- Public may submit a contact message (insert only, no select)
drop policy if exists "public insert contact" on contact_messages;
create policy "public insert contact" on contact_messages for insert with check (true);

-- ------------------------------------------------------------
-- Admin full access policies
-- ------------------------------------------------------------
drop policy if exists "admin all profiles" on profiles;
create policy "admin all profiles" on profiles for all
  using (is_admin()) with check (is_admin());

drop policy if exists "admin all projects" on projects;
create policy "admin all projects" on projects for all
  using (is_admin()) with check (is_admin());

drop policy if exists "admin all project_categories" on project_categories;
create policy "admin all project_categories" on project_categories for all
  using (is_admin()) with check (is_admin());

drop policy if exists "admin all skills" on skills;
create policy "admin all skills" on skills for all
  using (is_admin()) with check (is_admin());

drop policy if exists "admin all skill_categories" on skill_categories;
create policy "admin all skill_categories" on skill_categories for all
  using (is_admin()) with check (is_admin());

drop policy if exists "admin all experiences" on experiences;
create policy "admin all experiences" on experiences for all
  using (is_admin()) with check (is_admin());

drop policy if exists "admin all education" on education;
create policy "admin all education" on education for all
  using (is_admin()) with check (is_admin());

drop policy if exists "admin all certifications" on certifications;
create policy "admin all certifications" on certifications for all
  using (is_admin()) with check (is_admin());

drop policy if exists "admin all awards" on awards;
create policy "admin all awards" on awards for all
  using (is_admin()) with check (is_admin());

drop policy if exists "admin all services" on services;
create policy "admin all services" on services for all
  using (is_admin()) with check (is_admin());

drop policy if exists "admin all gallery" on gallery_items;
create policy "admin all gallery" on gallery_items for all
  using (is_admin()) with check (is_admin());

drop policy if exists "admin all messages" on contact_messages;
create policy "admin all messages" on contact_messages for all
  using (is_admin()) with check (is_admin());

drop policy if exists "admin all settings" on site_settings;
create policy "admin all settings" on site_settings for all
  using (is_admin()) with check (is_admin());