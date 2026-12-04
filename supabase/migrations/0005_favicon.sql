-- ============================================================================
-- HARRYAN RAMS :: 0005 — ADMIN-UPLOADABLE SITE FAVICON
-- ----------------------------------------------------------------------------
-- Paste this whole file into Supabase -> SQL Editor -> Run. Safe to re-run.
-- Adds a `favicon_url` column to the profile so the owner can replace the
-- bundled browser-tab icon from the Admin Dashboard (Profile & About page).
-- ============================================================================

alter table public.site_profile
  add column if not exists favicon_url text;
