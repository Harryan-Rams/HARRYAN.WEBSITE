-- ============================================================================
-- HARRYAN RAMS :: My Personal World
-- Supabase / PostgreSQL schema, Row Level Security and storage bucket.
--
-- Run this in the Supabase SQL editor (or `supabase db push`) before adding
-- your project keys to `.env`. The frontend only ever uses the public anon
-- key — every rule below is enforced by the database, never by the client.
--
-- IMPORTANT: replace the owner email below if it ever changes.
--   Owner email: harryanrams2007@gmail.com
-- ============================================================================

-- ---------------------------------------------------------------------------
-- Owner helper
-- ---------------------------------------------------------------------------
-- A single, reusable check used by every policy. Returns true only for the
-- signed-in owner account, so a policy can never be bypassed from the client.
create or replace function public.is_owner()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(auth.jwt() ->> 'email', '') = 'harryanrams2007@gmail.com';
$$;

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

-- Singleton profile row.
create table if not exists public.site_profile (
  id           text primary key default 'profile',
  full_name    text not null default 'Harryan Rams',
  tagline      text not null default 'My Personal World',
  headline     text not null default '',
  bio_short    text not null default '',
  bio_long     text not null default '',
  location     text not null default '',
  email        text not null default '',
  phone        text not null default '',
  avatar_url   text,
  hero_url     text,
  favicon_url  text,
  updated_at   timestamptz not null default now()
);

create table if not exists public.story_chapters (
  id          text primary key,
  order_index int  not null default 0,
  number      text not null default '',
  title       text not null default '',
  period      text not null default '',
  summary     text not null default '',
  body        text not null default '',
  image_url   text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table if not exists public.projects (
  id          text primary key,
  title       text not null default '',
  slug        text not null default '',
  category    text not null default '',
  summary     text not null default '',
  description text not null default '',
  image_url   text,
  tags        text[] not null default '{}',
  link        text,
  status      text not null default 'active'
                check (status in ('active', 'completed', 'planned')),
  featured    boolean not null default false,
  order_index int not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table if not exists public.media_items (
  id            text primary key,
  title         text not null default '',
  type          text not null default 'video'
                  check (type in ('video', 'audio', 'photo', 'design')),
  description   text not null default '',
  thumbnail_url text,
  media_url     text,
  embed_url     text,
  year          text not null default '',
  order_index   int not null default 0,
  created_at    timestamptz not null default now()
);

create table if not exists public.gallery_images (
  id          text primary key,
  title       text not null default '',
  caption     text not null default '',
  image_url   text not null default '',
  album       text not null default '',
  order_index int not null default 0,
  created_at  timestamptz not null default now()
);

create table if not exists public.achievements (
  id          text primary key,
  title       text not null default '',
  description text not null default '',
  date        text not null default '',
  category    text not null default '',
  icon        text,
  order_index int not null default 0,
  created_at  timestamptz not null default now()
);

create table if not exists public.blog_posts (
  id           text primary key,
  title        text not null default '',
  slug         text not null default '',
  excerpt      text not null default '',
  content      text not null default '',
  cover_url    text,
  tags         text[] not null default '{}',
  status       text not null default 'draft'
                 check (status in ('draft', 'published')),
  published_at text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- Submitted by the public contact form (anonymous insert allowed).
create table if not exists public.contact_messages (
  id         text primary key,
  name       text not null default '',
  email      text not null default '',
  subject    text not null default '',
  message    text not null default '',
  read       boolean not null default false,
  created_at timestamptz not null default now()
);

-- ------------------------------ private area -------------------------------

create table if not exists public.memories (
  id          text primary key,
  title       text not null default '',
  content     text not null default '',
  date        text not null default '',
  image_url   text,
  category    text not null default '',
  order_index int not null default 0,
  created_at  timestamptz not null default now()
);

create table if not exists public.love_stories (
  id                 text primary key,
  name               text not null default '',
  nickname           text not null default '',
  relationship_label text not null default '',
  first_met          text not null default '',
  official_date      text,
  met_where          text not null default '',
  story              text not null default '',
  portrait_url       text,
  accent             text not null default 'wine',
  order_index        int not null default 0,
  created_at         timestamptz not null default now()
);

create table if not exists public.love_story_events (
  id          text primary key,
  story_id    text not null references public.love_stories(id) on delete cascade,
  title       text not null default '',
  description text not null default '',
  date        text not null default '',
  image_url   text,
  order_index int not null default 0
);

create table if not exists public.love_story_memories (
  id         text primary key,
  story_id   text not null references public.love_stories(id) on delete cascade,
  title      text not null default '',
  content    text not null default '',
  image_url  text,
  created_at timestamptz not null default now()
);

create table if not exists public.social_links (
  id          text primary key,
  label       text not null default '',
  url         text not null default '',
  icon        text not null default '',
  order_index int not null default 0
);

-- Helpful indexes for the filters the app performs.
create index if not exists love_story_events_story_idx   on public.love_story_events (story_id);
create index if not exists love_story_memories_story_idx on public.love_story_memories (story_id);
create index if not exists contact_messages_created_idx  on public.contact_messages (created_at desc);
create index if not exists blog_posts_status_idx         on public.blog_posts (status);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
-- Every table is locked down by default. Public content is readable by anyone;
-- private content and all writes belong to the owner only.

alter table public.site_profile         enable row level security;
alter table public.story_chapters       enable row level security;
alter table public.projects             enable row level security;
alter table public.media_items          enable row level security;
alter table public.gallery_images       enable row level security;
alter table public.achievements         enable row level security;
alter table public.blog_posts           enable row level security;
alter table public.contact_messages     enable row level security;
alter table public.memories             enable row level security;
alter table public.love_stories         enable row level security;
alter table public.love_story_events    enable row level security;
alter table public.love_story_memories  enable row level security;
alter table public.social_links         enable row level security;

-- ------------------------- public read (anyone) ---------------------------

drop policy if exists "public read site_profile" on public.site_profile;
create policy "public read site_profile" on public.site_profile
  for select using (true);

drop policy if exists "public read story_chapters" on public.story_chapters;
create policy "public read story_chapters" on public.story_chapters
  for select using (true);

drop policy if exists "public read projects" on public.projects;
create policy "public read projects" on public.projects
  for select using (true);

drop policy if exists "public read media_items" on public.media_items;
create policy "public read media_items" on public.media_items
  for select using (true);

drop policy if exists "public read gallery_images" on public.gallery_images;
create policy "public read gallery_images" on public.gallery_images
  for select using (true);

drop policy if exists "public read achievements" on public.achievements;
create policy "public read achievements" on public.achievements
  for select using (true);

drop policy if exists "public read social_links" on public.social_links;
create policy "public read social_links" on public.social_links
  for select using (true);

-- Blog: published posts are public; drafts stay owner-only.
drop policy if exists "public read published posts" on public.blog_posts;
create policy "public read published posts" on public.blog_posts
  for select using (status = 'published');

drop policy if exists "owner read drafts" on public.blog_posts;
create policy "owner read drafts" on public.blog_posts
  for select using (public.is_owner());

-- Contact form: anyone may submit; only the owner may read or manage.
drop policy if exists "anyone can send a message" on public.contact_messages;
create policy "anyone can send a message" on public.contact_messages
  for insert with check (true);

drop policy if exists "owner reads messages" on public.contact_messages;
create policy "owner reads messages" on public.contact_messages
  for select using (public.is_owner());

drop policy if exists "owner updates messages" on public.contact_messages;
create policy "owner updates messages" on public.contact_messages
  for update using (public.is_owner()) with check (public.is_owner());

drop policy if exists "owner deletes messages" on public.contact_messages;
create policy "owner deletes messages" on public.contact_messages
  for delete using (public.is_owner());

-- --------------------------- owner-only (private) --------------------------
-- Private memories and love stories: completely invisible to everyone else.

do $$
declare
  t text;
  private_tables text[] := array[
    'memories',
    'love_stories',
    'love_story_events',
    'love_story_memories'
  ];
begin
  foreach t in array private_tables loop
    execute format('drop policy if exists "owner all %1$s" on public.%1$I;', t);
    execute format(
      'create policy "owner all %1$s" on public.%1$I for all using (public.is_owner()) with check (public.is_owner());',
      t
    );
  end loop;
end $$;

-- ------------------------- owner write (public content) --------------------

do $$
declare
  t text;
  content_tables text[] := array[
    'site_profile',
    'story_chapters',
    'projects',
    'media_items',
    'gallery_images',
    'achievements',
    'blog_posts',
    'social_links'
  ];
begin
  foreach t in array content_tables loop
    execute format('drop policy if exists "owner write %1$s" on public.%1$I;', t);
    execute format(
      'create policy "owner write %1$s" on public.%1$I for all using (public.is_owner()) with check (public.is_owner());',
      t
    );
  end loop;
end $$;

-- ---------------------------------------------------------------------------
-- Storage: public `media` bucket, owner-only uploads
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "public read media bucket" on storage.objects;
create policy "public read media bucket" on storage.objects
  for select using (bucket_id = 'media');

drop policy if exists "owner uploads media" on storage.objects;
create policy "owner uploads media" on storage.objects
  for insert with check (bucket_id = 'media' and public.is_owner());

drop policy if exists "owner updates media" on storage.objects;
create policy "owner updates media" on storage.objects
  for update using (bucket_id = 'media' and public.is_owner());

drop policy if exists "owner deletes media" on storage.objects;
create policy "owner deletes media" on storage.objects
  for delete using (bucket_id = 'media' and public.is_owner());

-- ============================================================================
-- End of migration.
-- After running this, sign up the owner account in Supabase Auth using
-- harryanrams2007@gmail.com, then add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
-- to your .env file.
-- ============================================================================
