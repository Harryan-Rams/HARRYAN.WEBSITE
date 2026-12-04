-- ============================================================================
-- HARRYAN RAMS :: 0007 — NANCY JOJO, THE FULL STORY
-- ----------------------------------------------------------------------------
-- Paste this whole file into Supabase -> SQL Editor -> Run.
-- Safe to run more than once (uses ON CONFLICT DO UPDATE).
--
-- Updates the Nancy Jojo love-story profile with the complete narrative,
-- the 4-moment timeline and the "Why I Love Jojo" section supplied by the
-- owner. The story stays private (is_public=false).
--
-- Requires: 0002_public_love_story.sql (adds the is_public column).
-- ============================================================================

insert into public.love_stories
  (id, name, nickname, relationship_label, first_met, official_date, met_where, story, accent, order_index, is_public)
values
  (
    'love-nancy',
    'Nancy Jojo',
    'Jojo',
    'A story of love, patience and appreciation',
    '2025-12-26',
    null,
    'Youth Conference',
    'A Story of Love, Patience and Appreciation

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
Someone who calls you JOJO.',
    'blush',
    3,
    false
  )
on conflict (id) do update set
  name = excluded.name,
  nickname = excluded.nickname,
  relationship_label = excluded.relationship_label,
  first_met = excluded.first_met,
  official_date = excluded.official_date,
  met_where = excluded.met_where,
  story = excluded.story,
  accent = excluded.accent,
  order_index = excluded.order_index,
  is_public = excluded.is_public;

-- ------------------------- timeline (4 moments) ----------------------------
insert into public.love_story_events (id, story_id, title, description, date, order_index) values
  ('lse-nancy-1', 'love-nancy', 'First meeting at a Youth Conference',
   'Our story began on 26th December 2025, during a Youth Conference. It was a special day because that was when I gathered the courage to approach her.',
   '2025-12-26', 1),
  ('lse-nancy-2', 'love-nancy', 'I told her I loved her',
   'I told her that I loved her and that I would really like to date her. She told me that she would call me and let me know her decision.',
   '2025-12-26', 2),
  ('lse-nancy-3', 'love-nancy', 'Waiting for the call',
   'I waited, hoping to hear from her, but months passed without receiving that call. Despite the silence, I still wanted to understand what had happened.',
   '', 3),
  ('lse-nancy-4', 'love-nancy', 'Meeting again and finding understanding',
   'On 23rd November 2026 we met again. I asked her what had happened and why I never received the response I was waiting for. She finally explained her reason, and that gave me a better understanding of the situation.',
   '2026-11-23', 4)
on conflict (id) do update set
  story_id = excluded.story_id,
  title = excluded.title,
  description = excluded.description,
  date = excluded.date,
  order_index = excluded.order_index;
