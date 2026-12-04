-- ============================================================================
-- HARRYAN RAMS :: 0002 — MAKE ONE LOVE STORY PUBLIC
-- ----------------------------------------------------------------------------
-- Paste this whole file into Supabase -> SQL Editor -> Run.
-- Safe to run more than once.
--
-- What it does:
--   * Adds an `is_public` flag to love_stories (default: private).
--   * Marks the Marion Masha story as public.
--   * Lets anyone READ a story flagged public, and its timeline events.
--   * Private notes (love_story_memories) stay owner-only.
--   * Only the signed-in owner can create / edit / delete anything.
-- ============================================================================

-- 1) The flag. Private by default; the owner flips it per story in the dashboard.
alter table public.love_stories
  add column if not exists is_public boolean not null default false;

-- 2) Share the Marion Masha story.
update public.love_stories set is_public = true where id = 'love-marion';

-- 3) Anyone may read a story that is marked public.
drop policy if exists "public read shared love stories" on public.love_stories;
create policy "public read shared love stories" on public.love_stories
  for select using (is_public);

-- 4) Anyone may read the timeline events of a public story.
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

-- 5) Private notes stay private — love_story_memories keeps its owner-only
--    policy from 0001, so nothing changes there.
--
-- Note: the existing "owner all ..." policies already let the owner do
-- everything; these new policies only ADD public read access.
