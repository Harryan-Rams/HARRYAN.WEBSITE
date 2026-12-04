-- ============================================================================
-- HARRYAN RAMS :: 0004 — HOMEPAGE HERO SLIDESHOW
-- ----------------------------------------------------------------------------
-- Paste this whole file into Supabase -> SQL Editor -> Run. Safe to re-run.
-- Adds a `hero` flag to gallery images so the owner can choose which photos
-- rotate through the homepage background.
-- ============================================================================

alter table public.gallery_images
  add column if not exists hero boolean not null default false;
