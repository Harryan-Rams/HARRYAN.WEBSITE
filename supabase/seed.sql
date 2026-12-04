-- ============================================================================
-- HARRYAN RAMS :: Seed data
-- ----------------------------------------------------------------------------
-- Run this AFTER running 0001_init.sql to populate the database with the
-- initial profile, story chapters, projects, media and so on.
--
-- These values mirror src/data/seed.ts exactly. Edit them here (or through the
-- Admin Dashboard) any time.
--
-- IMPORTANT: names, dates and chapter titles come directly from Harryan's
-- supplied biography. No facts have been invented.
-- ============================================================================

-- ------------------------------ site profile -------------------------------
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
  full_name  = excluded.full_name,
  tagline    = excluded.tagline,
  headline   = excluded.headline,
  bio_short  = excluded.bio_short,
  bio_long   = excluded.bio_long,
  location   = excluded.location,
  email      = excluded.email,
  phone      = excluded.phone,
  updated_at = now();

-- ----------------------------- story chapters ------------------------------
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
  order_index = excluded.order_index,
  number      = excluded.number,
  title       = excluded.title,
  period      = excluded.period,
  summary     = excluded.summary,
  body        = excluded.body,
  updated_at  = now();

-- -------------------------------- projects ---------------------------------
insert into public.projects (id, title, slug, category, summary, description, tags, status, featured, order_index) values
  ('project-hbank', 'H-BANK', 'h-bank', 'Fintech', 'A banking and financial technology project.', 'H-BANK is one of Harryan''s core technology projects — a venture in the world of banking and financial technology. Details, features and links can be managed at any time from the Admin Dashboard.', '{Fintech,Technology,Product}', 'active', true, 1),
  ('project-compassion-safe', 'Compassion Safe', 'compassion-safe', 'Community', 'A compassion-driven safety and community project.', 'Compassion Safe is a project built around compassion and community safety. It reflects Harryan''s commitment to work that protects and serves the people around him.', '{Compassion,Community,Impact}', 'active', true, 2),
  ('project-compassion-peach', 'Compassion-Peach', 'compassion-peach', 'Community', 'The Compassion-Peach project — warm, human-centred work.', 'Compassion-Peach is a project close to Harryan''s heart, and the subject of its own chapter in his story. It stands for warmth, care and building something that helps people.', '{Compassion,Design,Community}', 'active', true, 3),
  ('project-fgck-media', 'FGCK Lwanda CDC Media Group', 'fgck-lwanda-cdc-media-group', 'Media', 'A media group covering full media development.', 'FGCK Lwanda CDC Media Group is Harryan''s media collective — covering full media development, from production to publishing. It is the home of his media work and creative output.', '{Media,Production,Team}', 'active', true, 4)
on conflict (id) do update set
  title       = excluded.title,
  slug        = excluded.slug,
  category    = excluded.category,
  summary     = excluded.summary,
  description = excluded.description,
  tags        = excluded.tags,
  status      = excluded.status,
  featured    = excluded.featured,
  order_index = excluded.order_index,
  updated_at  = now();

-- --------------------------------- media -----------------------------------
insert into public.media_items (id, title, type, description, year, order_index) values
  ('media-01', 'FGCK Lwanda CDC Media Group — Showreel', 'video', 'A showcase of the media group''s production work.', '2025', 1),
  ('media-02', 'Music & Sound', 'audio', 'Original music and sound work from the journey into music.', '2024', 2),
  ('media-03', 'Design Collection', 'design', 'Selected graphic and product design work.', '2025', 3)
on conflict (id) do update set
  title       = excluded.title,
  type        = excluded.type,
  description = excluded.description,
  year        = excluded.year,
  order_index = excluded.order_index;

-- -------------------------------- gallery ----------------------------------
insert into public.gallery_images (id, title, caption, image_url, album, order_index) values
  ('gallery-01', 'Portrait', 'A portrait moment.', '', 'Portraits', 1),
  ('gallery-02', 'In the Field', 'Working on location.', '', 'Work', 2),
  ('gallery-03', 'With the Team', 'Moments with the media group.', '', 'Work', 3)
on conflict (id) do update set
  title       = excluded.title,
  caption     = excluded.caption,
  image_url   = excluded.image_url,
  album       = excluded.album,
  order_index = excluded.order_index;

-- ------------------------------ achievements -------------------------------
insert into public.achievements (id, title, description, date, category, icon, order_index) values
  ('ach-01', 'Founded FGCK Lwanda CDC Media Group', 'Established a media group dedicated to full media development.', '2025-01-01', 'Media', 'Radio', 1),
  ('ach-02', 'Launched the Compassion-Peach Project', 'Created a compassion-driven project centred on helping people.', '2025-06-01', 'Community', 'Heart', 2)
on conflict (id) do update set
  title       = excluded.title,
  description = excluded.description,
  date        = excluded.date,
  category    = excluded.category,
  icon        = excluded.icon,
  order_index = excluded.order_index;

-- --------------------------------- blog ------------------------------------
insert into public.blog_posts (id, title, slug, excerpt, content, tags, status, published_at) values
  ('post-01', 'Welcome to my personal world', 'welcome-to-my-personal-world', 'An introduction to this website, and to the story it holds.', 'Welcome. This website is my personal world — a place for my story, my projects, my media, my gallery and my thoughts.

Everything here is built from my own experience. Take your time, look around, and get to know the journey.', '{Personal,Introduction}', 'published', '2025-11-24')
on conflict (id) do update set
  title        = excluded.title,
  slug         = excluded.slug,
  excerpt      = excluded.excerpt,
  content      = excluded.content,
  tags         = excluded.tags,
  status       = excluded.status,
  published_at = excluded.published_at,
  updated_at   = now();

-- ------------------------------- memories ----------------------------------
insert into public.memories (id, title, content, date, category, order_index) values
  ('memory-01', 'My first memory to keep here', 'This is a private space for my own memories. I can add, edit and remove them any time from the Admin Dashboard. Nothing here is ever shown on the public website.', '2025-11-24', 'Personal', 1)
on conflict (id) do update set
  title       = excluded.title,
  content     = excluded.content,
  date        = excluded.date,
  category    = excluded.category,
  order_index = excluded.order_index;

-- ------------------------------ love stories -------------------------------
insert into public.love_stories (id, name, nickname, relationship_label, first_met, official_date, met_where, story, accent, order_index) values
  ('love-marion', 'Marion Masha', '', 'Official relationship', '2025-11-24', '2025-11-24', 'Homa Bay Cluster, Compassion Kenya', 'We met through the Homa Bay Cluster Compassion Kenya. Our official relationship date is 24 November 2025 — the day she said YES.', 'wine', 1),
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

I may have taken time to express my feelings, but one thing is certain: you are special to me.', 'wine', 2),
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
Someone who calls you JOJO.', 'blush', 3)
on conflict (id) do update set
  name               = excluded.name,
  nickname           = excluded.nickname,
  relationship_label = excluded.relationship_label,
  first_met          = excluded.first_met,
  official_date      = excluded.official_date,
  met_where          = excluded.met_where,
  story              = excluded.story,
  accent             = excluded.accent,
  order_index        = excluded.order_index;

-- ------------------------- love story events -------------------------------
insert into public.love_story_events (id, story_id, title, description, date, order_index) values
  ('lse-marion-1', 'love-marion', 'We met', 'Met through the Homa Bay Cluster, Compassion Kenya.', '2025-11-24', 1),
  ('lse-marion-2', 'love-marion', 'She said YES', 'The special moment — she said yes.', '2025-11-24', 2),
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
  story_id    = excluded.story_id,
  title       = excluded.title,
  description = excluded.description,
  date        = excluded.date,
  order_index = excluded.order_index;

-- ------------------------------ social links -------------------------------
insert into public.social_links (id, label, url, icon, order_index) values
  ('social-ig',   'Instagram', 'https://instagram.com/',              'Instagram', 1),
  ('social-yt',   'YouTube',   'https://youtube.com/',                'Youtube',   2),
  ('social-x',    'X',         'https://x.com/',                      'Twitter',   3),
  ('social-mail', 'Email',     'mailto:harryanrams2007@gmail.com',        'Mail',      4)
on conflict (id) do update set
  label       = excluded.label,
  url         = excluded.url,
  icon        = excluded.icon,
  order_index = excluded.order_index;

-- ============================================================================
-- End of seed.
-- ============================================================================
