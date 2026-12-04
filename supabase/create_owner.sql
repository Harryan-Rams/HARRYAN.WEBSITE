-- ============================================================================
-- HARRYAN RAMS :: Create the owner authentication account
-- ----------------------------------------------------------------------------
-- Run this AFTER `migrations/0001_init.sql`.
--
-- Supabase Auth keeps its users in the built-in `auth.users` table. This script
-- creates your owner account there directly with a bcrypt-hashed password, so
-- you can sign in at /login without using the dashboard UI.
--
-- HOW TO USE
--   1. Change the password below (owner_password) to a strong one you'll keep.
--   2. Paste this whole file into Supabase -> SQL Editor -> Run.
--   3. Sign in on your website at /login with:
--         email:    harryanrams2007@gmail.com
--         password: the one you set here
--
-- NOTES
--   - The email must exactly match VITE_OWNER_EMAIL in your .env file, and the
--     address used by the is_owner() function in 0001_init.sql.
--   - Re-running this script is safe: it skips creation if the user exists.
--   - The password is stored only as a bcrypt hash. Plain text never persists.
-- ============================================================================

-- Supabase hashes passwords with bcrypt (pgcrypto's crypt/gen_salt).
create extension if not exists pgcrypto with schema extensions;

do $$
declare
  owner_email    text := 'harryanrams2007@gmail.com';          -- << must match .env
  owner_password text := 'ChangeMe-StrongPassword123!';    -- << CHANGE THIS
  owner_name     text := 'Harryan Rams';
  new_user_id    uuid;
begin
  -- 1. Skip if the account already exists.
  select id into new_user_id from auth.users where email = owner_email;

  if new_user_id is not null then
    raise notice 'Owner account % already exists (id %). Nothing to do.', owner_email, new_user_id;
    return;
  end if;

  new_user_id := gen_random_uuid();

  -- 2. Create the user row. email_confirmed_at = now() means "already
  --    confirmed", so no verification email is required to sign in.
  insert into auth.users (
    instance_id,
    id,
    aud,
    role,
    email,
    encrypted_password,
    email_confirmed_at,
    created_at,
    updated_at,
    raw_app_meta_data,
    raw_user_meta_data,
    confirmation_token,
    recovery_token,
    email_change_token_new,
    email_change
  ) values (
    '00000000-0000-0000-0000-000000000000',
    new_user_id,
    'authenticated',
    'authenticated',
    owner_email,
    extensions.crypt(owner_password, extensions.gen_salt('bf')),
    now(),
    now(),
    now(),
    jsonb_build_object('provider', 'email', 'providers', jsonb_build_array('email')),
    jsonb_build_object('full_name', owner_name),
    '', '', '', ''
  );

  -- 3. Create the matching email identity. GoTrue (Supabase Auth) needs this
  --    row for email/password sign-in to resolve the user.
  insert into auth.identities (
    id,
    user_id,
    provider_id,
    identity_data,
    provider,
    last_sign_in_at,
    created_at,
    updated_at
  ) values (
    gen_random_uuid(),
    new_user_id,
    new_user_id::text,
    jsonb_build_object('sub', new_user_id::text, 'email', owner_email),
    'email',
    now(),
    now(),
    now()
  );

  raise notice 'Owner account % created (id %). You can now sign in at /login.', owner_email, new_user_id;
end $$;

-- ---------------------------------------------------------------------------
-- OPTIONAL: change the password later
-- ---------------------------------------------------------------------------
-- To reset the owner password, run this with your new password:
--
--   update auth.users
--      set encrypted_password = extensions.crypt('YourNewPassword', extensions.gen_salt('bf')),
--          updated_at = now()
--    where email = 'harryanrams2007@gmail.com';
--
-- ---------------------------------------------------------------------------
-- OPTIONAL: verify the account
-- ---------------------------------------------------------------------------
--   select id, email, email_confirmed_at, created_at
--     from auth.users
--    where email = 'harryanrams2007@gmail.com';
-- ============================================================================
