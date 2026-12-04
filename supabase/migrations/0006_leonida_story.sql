-- ============================================================================
-- HARRYAN RAMS :: 0006 — LEONIDA AKINYI JUMA, THE FULL STORY
-- ----------------------------------------------------------------------------
-- Paste this whole file into Supabase -> SQL Editor -> Run.
-- Safe to run more than once (uses ON CONFLICT DO UPDATE).
--
-- Updates the Leonida Akinyi Juma love-story profile with the complete
-- narrative, the 5-moment timeline and the "Why I Love Her" personality
-- description supplied by the owner. The story stays private (is_public=false).
--
-- Requires: 0002_public_love_story.sql (adds the is_public column).
-- ============================================================================

insert into public.love_stories
  (id, name, nickname, relationship_label, first_met, official_date, met_where, story, accent, order_index, is_public)
values
  (
    'love-leonida',
    'Leonida Akinyi Juma',
    '',
    'The girl I once admired from a distance',
    '',
    null,
    'Bishop Odongo Academy',
    'The Girl I Once Admired From a Distance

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

I may have taken time to express my feelings, but one thing is certain: you are special to me.',
    'wine',
    2,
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

-- ------------------------- timeline (5 moments) ----------------------------
insert into public.love_story_events (id, story_id, title, description, date, order_index) values
  ('lse-leonida-1', 'love-leonida', 'First meeting at Bishop Odongo Academy',
   'I first met Leonida Akinyi Juma while studying at Bishop Odongo Academy. From the first moment I saw her, I found her beautiful and special — though I kept my feelings to myself.',
   '', 1),
  ('lse-leonida-2', 'love-leonida', 'The second week — gathering the courage',
   'During my second week at the school, I finally gathered the courage to approach her and tell her how I felt. My heart was racing the whole way there.',
   '', 2),
  ('lse-leonida-3', 'love-leonida', 'The nervous first approach',
   'As soon as I got close to her, everything I had planned disappeared. I became confused, nervous and almost lost my words. The feelings stayed, even though the words did not.',
   '', 3),
  ('lse-leonida-4', 'love-leonida', 'Reconnecting on Facebook in 2026',
   'Time passed, but the feelings remained. Then in 2026 something beautiful happened — we met again on Facebook, and this time I decided not to hide how I felt.',
   '', 4),
  ('lse-leonida-5', 'love-leonida', 'She said yes',
   'I opened my heart and told her everything I had wanted to say for so long. To my happiness, she accepted me.',
   '', 5)
on conflict (id) do update set
  story_id = excluded.story_id,
  title = excluded.title,
  description = excluded.description,
  date = excluded.date,
  order_index = excluded.order_index;
