-- ============================================================================
-- HARRYAN RAMS :: 0003 — MARION MASHA, THE FULL STORY
-- ----------------------------------------------------------------------------
-- Paste this whole file into Supabase -> SQL Editor -> Run.
-- Safe to run more than once.
--
-- Run 0002_public_love_story.sql FIRST (it adds the is_public column).
-- ============================================================================

insert into public.love_stories
  (id, name, nickname, relationship_label, first_met, official_date, met_where, story, accent, order_index, is_public)
values
  (
    'love-marion',
    'Marion Masha',
    '',
    'Official relationship',
    '',
    '2025-11-24',
    'Homa Bay Cluster Compassion Kenya — Soft Talents event at Ambassador Pamela Mboya Girls High School',
    'How we met
Our journey began through the Homa Bay Cluster Compassion Kenya. We first met at Ambassador Pamela Mboya Girls High School when we attended a Soft Talents event.

The day she said YES
Our official relationship began on 24 November 2025. That was the special day Marion said YES to me, marking the beginning of our relationship.

Who Marion is
Marion is such an amazing girl. She is cool, understanding, caring and easy to talk to. She has a beautiful heart, a humble spirit and a special way of making people feel comfortable around her. She listens, respects others and knows how to handle situations maturely. Honestly, she is one of those rare girls whose personality speaks louder than words.

Our challenges and understanding
Even though we sometimes experience conflicts and misunderstandings, what matters is the ability to understand each other, remain calm and work through difficult moments. Like every relationship, ours has its own challenges, but every experience becomes another part of our story.

A special message
Marion, you are a special part of my journey. Our story is still being written, and I hope the memories we create will always remain meaningful. 24 November 2025 — the day she said YES.',
    'wine',
    1,
    true
  )
on conflict (id) do update set
  name = excluded.name,
  relationship_label = excluded.relationship_label,
  first_met = excluded.first_met,
  official_date = excluded.official_date,
  met_where = excluded.met_where,
  story = excluded.story,
  accent = excluded.accent,
  order_index = excluded.order_index,
  is_public = excluded.is_public;

-- -------- timeline: how we met, and the day she said YES -------------------
insert into public.love_story_events (id, story_id, title, description, date, order_index) values
  ('lse-marion-1', 'love-marion', 'We first met',
   'We first met at Ambassador Pamela Mboya Girls High School during a Soft Talents event, through the Homa Bay Cluster Compassion Kenya.',
   '', 1),
  ('lse-marion-2', 'love-marion', 'She said YES',
   'The special day Marion said YES to me — the beginning of our relationship.',
   '2025-11-24', 2)
on conflict (id) do update set
  story_id = excluded.story_id,
  title = excluded.title,
  description = excluded.description,
  date = excluded.date,
  order_index = excluded.order_index;
