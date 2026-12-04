-- ============================================================================
-- HARRYAN RAMS :: COMPLETE DATABASE SETUP  (paste this whole file)
-- ----------------------------------------------------------------------------
-- Fixes: "Could not find the table 'public.site_profile' in the schema cache"
--
-- HOW TO USE
--   1. Open your Supabase project -> SQL Editor -> New query.
--   2. Copy EVERYTHING in this file and paste it.
--   3. Click Run.  (It is safe to run more than once.)
--
-- This file does, in order:
--   PART 1  Create all tables
--   PART 2  Turn on Row Level Security + policies
--   PART 3  Create the public `media` storage bucket
--   PART 4  Insert your initial content
--
-- AFTER THIS FILE: run create_owner.sql to create your login account.
-- ============================================================================


-- ############################################################################
-- PART 1 :: TABLES
-- ############################################################################

-- Owner check used by every security policy below.
-- Returns true only for the signed-in owner account.
create or replace function public.is_owner()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(auth.jwt() ->> 'email', '') = 'harryanrams2007@gmail.com';
$$;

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
  hero        boolean not null default false,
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
  is_public          boolean not null default false,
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

-- Indexes for the filters the app performs.
create index if not exists love_story_events_story_idx   on public.love_story_events (story_id);
create index if not exists love_story_memories_story_idx on public.love_story_memories (story_id);
create index if not exists contact_messages_created_idx  on public.contact_messages (created_at desc);
create index if not exists blog_posts_status_idx         on public.blog_posts (status);


-- ############################################################################
-- PART 2 :: ROW LEVEL SECURITY
-- ############################################################################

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

-- --------------------- owner-only tables (fully private) -------------------
do $$
declare
  t text;
  private_tables text[] := array[
    'memories', 'love_stories', 'love_story_events', 'love_story_memories'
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

-- --------------- shared love story: public read, owner write ----------------
-- A love story is private unless its `is_public` flag is true. When it is,
-- anyone may read the story and its timeline events. Private notes
-- (love_story_memories) stay owner-only.
drop policy if exists "public read shared love stories" on public.love_stories;
create policy "public read shared love stories" on public.love_stories
  for select using (is_public);

drop policy if exists "public read shared love story events" on public.love_story_events;
create policy "public read shared love story events" on public.love_story_events
  for select using (
    exists (
      select 1
      from public.love_stories s
      where s.id = love_story_events.story_id
        and s.is_public
    )
  );

-- --------------------- owner write on all content tables -------------------
do $$
declare
  t text;
  content_tables text[] := array[
    'site_profile', 'story_chapters', 'projects', 'media_items',
    'gallery_images', 'achievements', 'blog_posts', 'social_links'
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


-- ############################################################################
-- PART 3 :: STORAGE BUCKET
-- ############################################################################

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


-- ############################################################################
-- PART 4 :: INITIAL CONTENT
-- ############################################################################

insert into public.site_profile (id, full_name, tagline, headline, bio_short, bio_long, location, email, phone)
values (
  'profile',
  'Harryan Rams',
  'My Personal World',
  'Creator, developer and storyteller — building a world worth remembering.',
  'Harryan Rams is a young Kenyan creator working across technology, design and media. This is his personal world: his story, his projects and the moments that shaped him.',
  'Born in Nairobi in 2009, Harryan Rams has grown from a curious child into a builder of technology, media and design projects. Along the way he discovered music, entered the world of technology, formed lifelong friendships, and began creating projects that serve real people in his community. This website is the home of that journey — an honest, living record of his story, his work and the people who matter most to him.',
  'Nairobi, Kenya',
  'harryanrams2007@gmail.com',
  ''
)
on conflict (id) do update set
  full_name = excluded.full_name, tagline = excluded.tagline, headline = excluded.headline,
  bio_short = excluded.bio_short, bio_long = excluded.bio_long, location = excluded.location,
  email = excluded.email, phone = excluded.phone, updated_at = now();

insert into public.story_chapters (id, order_index, number, title, period, summary, body) values
  ('chapter-01', 1,  '01', 'Born in Nairobi', '2009', 'The beginning of everything — born in Nairobi, Kenya, in 2009.', 'The story of Harryan Rams begins in Nairobi, Kenya, in 2009. This is the opening chapter — the place and the year where a new life, and a new world, started.'),
  ('chapter-02', 2,  '02', 'A New Beginning', '2016', 'In 2016, a new beginning shaped the years that followed.', 'In 2016 a new beginning arrived. This chapter marks a turning point — the start of a new season in Harryan''s life that would shape everything that came after.'),
  ('chapter-03', 3,  '03', 'Discovering Music', '', 'The chapter where music entered the story.', 'This is the chapter of discovering music — the sounds, the feelings and the first sparks of creativity that would stay part of Harryan''s world.'),
  ('chapter-04', 4,  '04', 'Entering Technology', '', 'Stepping into the world of technology.', 'Here the story turns toward technology — the moment Harryan stepped into a world of computers, curiosity and building things that had never existed before.'),
  ('chapter-05', 5,  '05', 'Design, Friendship and Growth', '', 'Design, friendship and personal growth came together.', 'A chapter about design, friendship and growth — learning to create, learning from people, and growing through both.'),
  ('chapter-06', 6,  '06', 'Programming and Media Journey', '', 'The journey into programming and media took shape.', 'This chapter follows the programming and media journey — writing code, telling stories, and bringing the two together.'),
  ('chapter-07', 7,  '07', 'The Big Project', '', 'The arrival of the big project.', 'The chapter of the big project — the moment ambition became something real, and a major idea began to take form.'),
  ('chapter-08', 8,  '08', 'Full Media Development', '', 'Moving into full media development.', 'Here the story expands into full media development — producing, building and running media work end to end.'),
  ('chapter-09', 9,  '09', 'Compassion-Peach Project', '', 'The Compassion-Peach project chapter.', 'A chapter centred on the Compassion-Peach project — work built with purpose, care and community in mind.'),
  ('chapter-10', 10, '10', 'Today and Tomorrow', '', 'Where things stand today, and where they go tomorrow.', 'This chapter looks at today and tomorrow — the present moment, and the direction the story is heading next.'),
  ('chapter-11', 11, '11', 'Closing Summary', '', 'A summary that brings the story together.', 'A closing summary — gathering the threads of the story so far, and honouring the journey that brought Harryan to this point.'),
  ('chapter-12', 12, '12', 'The Best Chapters Are Yet to Come', '', 'The story continues — the best chapters are yet to come.', 'The final chapter of this collection, and the first of the next: the best chapters are yet to come.')
on conflict (id) do update set
  order_index = excluded.order_index, number = excluded.number, title = excluded.title,
  period = excluded.period, summary = excluded.summary, body = excluded.body, updated_at = now();

insert into public.projects (id, title, slug, category, summary, description, tags, status, featured, order_index) values
  ('project-hbank', 'H-BANK', 'h-bank', 'Fintech', 'A banking and financial technology project.', 'H-BANK is one of Harryan''s core technology projects — a venture in the world of banking and financial technology. Details, features and links can be managed at any time from the Admin Dashboard.', '{Fintech,Technology,Product}', 'active', true, 1),
  ('project-compassion-safe', 'Compassion Safe', 'compassion-safe', 'Community', 'A compassion-driven safety and community project.', 'Compassion Safe is a project built around compassion and community safety. It reflects Harryan''s commitment to work that protects and serves the people around him.', '{Compassion,Community,Impact}', 'active', true, 2),
  ('project-compassion-peach', 'Compassion-Peach', 'compassion-peach', 'Community', 'The Compassion-Peach project — warm, human-centred work.', 'Compassion-Peach is a project close to Harryan''s heart, and the subject of its own chapter in his story. It stands for warmth, care and building something that helps people.', '{Compassion,Design,Community}', 'active', true, 3),
  ('project-fgck-media', 'FGCK Lwanda CDC Media Group', 'fgck-lwanda-cdc-media-group', 'Media', 'A media group covering full media development.', 'FGCK Lwanda CDC Media Group is Harryan''s media collective — covering full media development, from production to publishing. It is the home of his media work and creative output.', '{Media,Production,Team}', 'active', true, 4)
on conflict (id) do update set
  title = excluded.title, slug = excluded.slug, category = excluded.category, summary = excluded.summary,
  description = excluded.description, tags = excluded.tags, status = excluded.status,
  featured = excluded.featured, order_index = excluded.order_index, updated_at = now();

insert into public.media_items (id, title, type, description, year, order_index) values
  ('media-01', 'FGCK Lwanda CDC Media Group — Showreel', 'video', 'A showcase of the media group''s production work.', '2025', 1),
  ('media-02', 'Music & Sound', 'audio', 'Original music and sound work from the journey into music.', '2024', 2),
  ('media-03', 'Design Collection', 'design', 'Selected graphic and product design work.', '2025', 3)
on conflict (id) do update set
  title = excluded.title, type = excluded.type, description = excluded.description,
  year = excluded.year, order_index = excluded.order_index;

insert into public.gallery_images (id, title, caption, image_url, album, order_index, hero) values
  ('gallery-01', 'Portrait', 'A portrait moment.', '', 'Portraits', 1, false),
  ('gallery-02', 'In the Field', 'Working on location.', '', 'Work', 2, false),
  ('gallery-03', 'With the Team', 'Moments with the media group.', '', 'Work', 3, false)
on conflict (id) do update set
  title = excluded.title, caption = excluded.caption, image_url = excluded.image_url,
  album = excluded.album, order_index = excluded.order_index, hero = excluded.hero;

insert into public.achievements (id, title, description, date, category, icon, order_index) values
  ('ach-01', 'Founded FGCK Lwanda CDC Media Group', 'Established a media group dedicated to full media development.', '2025-01-01', 'Media', 'Radio', 1),
  ('ach-02', 'Launched the Compassion-Peach Project', 'Created a compassion-driven project centred on helping people.', '2025-06-01', 'Community', 'Heart', 2)
on conflict (id) do update set
  title = excluded.title, description = excluded.description, date = excluded.date,
  category = excluded.category, icon = excluded.icon, order_index = excluded.order_index;

insert into public.blog_posts (id, title, slug, excerpt, content, tags, status, published_at) values
  ('post-01', 'Welcome to my personal world', 'welcome-to-my-personal-world', 'An introduction to this website, and to the story it holds.', 'Welcome. This website is my personal world — a place for my story, my projects, my media, my gallery and my thoughts.

Everything here is built from my own experience. Take your time, look around, and get to know the journey.', '{Personal,Introduction}', 'published', '2025-11-24')
on conflict (id) do update set
  title = excluded.title, slug = excluded.slug, excerpt = excluded.excerpt, content = excluded.content,
  tags = excluded.tags, status = excluded.status, published_at = excluded.published_at, updated_at = now();

insert into public.memories (id, title, content, date, category, order_index) values
  ('memory-01', 'My first memory to keep here', 'This is a private space for my own memories. I can add, edit and remove them any time from the Admin Dashboard. Nothing here is ever shown on the public website.', '2025-11-24', 'Personal', 1)
on conflict (id) do update set
  title = excluded.title, content = excluded.content, date = excluded.date,
  category = excluded.category, order_index = excluded.order_index;

insert into public.love_stories (id, name, nickname, relationship_label, first_met, official_date, met_where, story, accent, order_index, is_public) values
  ('love-marion', 'Marion Masha', '', 'Official relationship', '', '2025-11-24', 'Homa Bay Cluster Compassion Kenya — Soft Talents event at Ambassador Pamela Mboya Girls High School', 'How we met
Our journey began through the Homa Bay Cluster Compassion Kenya. We first met at Ambassador Pamela Mboya Girls High School when we attended a Soft Talents event.

The day she said YES
Our official relationship began on 24 November 2025. That was the special day Marion said YES to me, marking the beginning of our relationship.

Who Marion is
Marion is such an amazing girl. She is cool, understanding, caring and easy to talk to. She has a beautiful heart, a humble spirit and a special way of making people feel comfortable around her. She listens, respects others and knows how to handle situations maturely. Honestly, she is one of those rare girls whose personality speaks louder than words.

Our challenges and understanding
Even though we sometimes experience conflicts and misunderstandings, what matters is the ability to understand each other, remain calm and work through difficult moments. Like every relationship, ours has its own challenges, but every experience becomes another part of our story.

A special message
Marion, you are a special part of my journey. Our story is still being written, and I hope the memories we create will always remain meaningful. 24 November 2025 — the day she said YES.', 'wine', 1, true),
  ('love-leonida', 'Leonida Akinyi Juma', '', 'The girl I once admired from a distance', '', null, 'Bishop Odongo Academy', 'The Girl I Once Admired From a Distance

Sometimes, life brings someone into your heart long before you get the courage to tell them how you feel.

I first met Leonida Akinyi Juma when I was studying at Bishop Odongo Academy. From the first time I saw her, I found her beautiful and special. I admired her, but approaching her and expressing my feelings was my biggest challenge.

During my second week at that school, I gathered the courage to approach her and tell her how I felt. But as soon as I got close to her, everything I had planned disappeared. I became confused, nervous and almost lost my words.

Time passed, but the feelings remained in my heart.

Then, in 2026, something beautiful happened. We met again on Facebook. This time, I decided not to hide my feelings. I opened my heart and told her everything I had wanted to say for so long. To my happiness, she accepted me.

Why I Love Her

Leonida is:
- Cool and calm.
- Understanding and caring.
- Kind-hearted.
- Loving and supportive.
- Humble and respectful.
- Beautiful inside and out.
- Patient and trustworthy.
- Special because of her personality.

Leonida, I don''t just love you because of your beauty. I appreciate the person you are, your character, your kindness and the peace your presence brings.

You were once the girl I admired from a distance, but today, you are someone I am grateful to have in my life.

I may have taken time to express my feelings, but one thing is certain: you are special to me.', 'wine', 2, false),
  ('love-nancy', 'Nancy Jojo', 'Jojo', 'A story of love, patience and appreciation', '2025-12-26', null, 'Youth Conference', 'A Story of Love, Patience and Appreciation

Some people come into our lives and leave a special mark on our hearts. For me, one of those people is a girl I lovingly call Jojo.

Our story began on 26th December 2025, during a Youth Conference. It was a special day because that was when I gathered the courage to approach her and express my feelings.

I told her that I loved her and that I would really like to date her. She told me that she would call me and let me know her decision.

I waited, hoping to hear from her, but months passed without receiving that call. Despite the silence, I still wanted to understand what had happened.

Then came 23rd November 2026, when we met again. I decided to ask her what had happened and why I never received the response I was waiting for. She finally explained her reason, and that gave me a better understanding of the situation.

Why I Love Jojo

What makes me love a girl is not simply her physical beauty. It is her character, her beautiful smile, her understanding, her honesty and the respect she gives me.

I appreciate a girl who supports me, communicates openly with me, remains loyal and genuinely cares about me.

I admire someone who understands me even when I struggle to express myself, stands beside me during difficult moments and makes me feel valued and appreciated.

To me, love is not just about physical attraction or how someone makes you feel. It is about appreciating who someone truly is.

I believe that a beautiful face may attract your eyes, but a beautiful heart can capture your soul.

A Special Message to Jojo

Jojo, you have a special place in my heart. I may not have the perfect words to explain everything I feel, but I want you to know that I appreciate you for who you are.

I believe that genuine love begins with friendship, understanding, honesty, respect and patience.

Whatever tomorrow brings, I want you to know that meeting you was a beautiful part of my journey.

You are not just a name in my story; you are someone who inspired a beautiful chapter of it.

With love,
Someone who calls you JOJO.', 'blush', 3, false)
on conflict (id) do update set
  name = excluded.name, nickname = excluded.nickname, relationship_label = excluded.relationship_label,
  first_met = excluded.first_met, official_date = excluded.official_date, met_where = excluded.met_where,
  story = excluded.story, accent = excluded.accent, order_index = excluded.order_index;

insert into public.love_story_events (id, story_id, title, description, date, order_index) values
  ('lse-marion-1', 'love-marion', 'We first met', 'We first met at Ambassador Pamela Mboya Girls High School during a Soft Talents event, through the Homa Bay Cluster Compassion Kenya.', '', 1),
  ('lse-marion-2', 'love-marion', 'She said YES', 'The special day Marion said YES to me — the beginning of our relationship.', '2025-11-24', 2),
  ('lse-leonida-1', 'love-leonida', 'First meeting at Bishop Odongo Academy', 'I first met Leonida Akinyi Juma while studying at Bishop Odongo Academy. From the first moment I saw her, I found her beautiful and special — though I kept my feelings to myself.', '', 1),
  ('lse-leonida-2', 'love-leonida', 'The second week — gathering the courage', 'During my second week at the school, I finally gathered the courage to approach her and tell her how I felt. My heart was racing the whole way there.', '', 2),
  ('lse-leonida-3', 'love-leonida', 'The nervous first approach', 'As soon as I got close to her, everything I had planned disappeared. I became confused, nervous and almost lost my words. The feelings stayed, even though the words did not.', '', 3),
  ('lse-leonida-4', 'love-leonida', 'Reconnecting on Facebook in 2026', 'Time passed, but the feelings remained. Then in 2026 something beautiful happened — we met again on Facebook, and this time I decided not to hide how I felt.', '', 4),
  ('lse-leonida-5', 'love-leonida', 'She said yes', 'I opened my heart and told her everything I had wanted to say for so long. To my happiness, she accepted me.', '', 5),
  ('lse-nancy-1', 'love-nancy', 'First meeting at a Youth Conference', 'Our story began on 26th December 2025, during a Youth Conference. It was a special day because that was when I gathered the courage to approach her.', '2025-12-26', 1),
  ('lse-nancy-2', 'love-nancy', 'I told her I loved her', 'I told her that I loved her and that I would really like to date her. She told me that she would call me and let me know her decision.', '2025-12-26', 2),
  ('lse-nancy-3', 'love-nancy', 'Waiting for the call', 'I waited, hoping to hear from her, but months passed without receiving that call. Despite the silence, I still wanted to understand what had happened.', '', 3),
  ('lse-nancy-4', 'love-nancy', 'Meeting again and finding understanding', 'On 23rd November 2026 we met again. I asked her what had happened and why I never received the response I was waiting for. She finally explained her reason, and that gave me a better understanding of the situation.', '2026-11-23', 4)
on conflict (id) do update set
  story_id = excluded.story_id, title = excluded.title, description = excluded.description,
  date = excluded.date, order_index = excluded.order_index;

insert into public.social_links (id, label, url, icon, order_index) values
  ('social-ig',   'Instagram', 'https://instagram.com/',       'Instagram', 1),
  ('social-yt',   'YouTube',   'https://youtube.com/',         'Youtube',   2),
  ('social-x',    'X',         'https://x.com/',               'Twitter',   3),
  ('social-mail', 'Email',     'mailto:harryanrams2007@gmail.com', 'Mail',      4)
on conflict (id) do update set
  label = excluded.label, url = excluded.url, icon = excluded.icon, order_index = excluded.order_index;

-- ============================================================================
-- DONE. All tables created and filled.
-- Next: run create_owner.sql to create your login account, then refresh the site.
-- ============================================================================
