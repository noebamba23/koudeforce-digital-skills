CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  phone text NOT NULL,
  full_name text NOT NULL,
  password_hash text NOT NULL,
  email_verified_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS users_phone_key ON users (phone);

CREATE TABLE IF NOT EXISTS email_verifications (
  token_hash text PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS tracks (
  id serial PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  category text NOT NULL,
  emoji text NOT NULL DEFAULT '📘',
  level text NOT NULL DEFAULT 'Débutant',
  summary text NOT NULL,
  description text NOT NULL,
  position int NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS lessons (
  id serial PRIMARY KEY,
  track_id int NOT NULL REFERENCES tracks(id) ON DELETE CASCADE,
  position int NOT NULL,
  title text NOT NULL,
  summary text NOT NULL,
  content text NOT NULL,
  duration_min int NOT NULL DEFAULT 15,
  UNIQUE (track_id, position)
);

CREATE TABLE IF NOT EXISTS enrollments (
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  track_id int NOT NULL REFERENCES tracks(id) ON DELETE CASCADE,
  enrolled_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, track_id)
);

CREATE TABLE IF NOT EXISTS lesson_progress (
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id int NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  completed_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, lesson_id)
);
