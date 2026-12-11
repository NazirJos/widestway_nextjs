-- Widestway CMS schema
-- All content tables: public read (anon), admin-only writes (authenticated + is_admin()).

-- ---------------------------------------------------------------------------
-- Admin users + role helper
-- ---------------------------------------------------------------------------

CREATE TABLE public.admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- SECURITY DEFINER so policy checks never recurse through RLS on admin_users.
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = pg_catalog, public, pg_temp
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_users WHERE user_id = (SELECT auth.uid())
  );
$$;

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "admins can read admin_users" ON public.admin_users
  FOR SELECT TO authenticated
  USING (public.is_admin());

CREATE POLICY "admins can manage admin_users" ON public.admin_users
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE TRIGGER admin_users_updated_at
  BEFORE UPDATE ON public.admin_users
  FOR EACH ROW EXECUTE FUNCTION system.update_updated_at();

-- ---------------------------------------------------------------------------
-- Schools
-- ---------------------------------------------------------------------------

CREATE TABLE public.schools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT,
  img_url TEXT,
  img_key TEXT,
  established TEXT,
  motto TEXT,
  mission TEXT,
  vision TEXT,
  address TEXT,
  phone TEXT,
  email TEXT,
  acct_name TEXT,
  bank TEXT,
  acct_no TEXT,
  is_orphanage BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.schools ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public read schools" ON public.schools
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "admin insert schools" ON public.schools
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());

CREATE POLICY "admin update schools" ON public.schools
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "admin delete schools" ON public.schools
  FOR DELETE TO authenticated USING (public.is_admin());

CREATE TRIGGER schools_updated_at
  BEFORE UPDATE ON public.schools
  FOR EACH ROW EXECUTE FUNCTION system.update_updated_at();

-- ---------------------------------------------------------------------------
-- Books
-- ---------------------------------------------------------------------------

CREATE TABLE public.books (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  author TEXT,
  cover_url TEXT,
  cover_key TEXT,
  book_url TEXT,
  book_key TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.books ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public read books" ON public.books
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "admin insert books" ON public.books
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());

CREATE POLICY "admin update books" ON public.books
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "admin delete books" ON public.books
  FOR DELETE TO authenticated USING (public.is_admin());

CREATE TRIGGER books_updated_at
  BEFORE UPDATE ON public.books
  FOR EACH ROW EXECUTE FUNCTION system.update_updated_at();

-- ---------------------------------------------------------------------------
-- Audio tracks
-- ---------------------------------------------------------------------------

CREATE TABLE public.audio_tracks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  url TEXT,
  key TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.audio_tracks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public read audio_tracks" ON public.audio_tracks
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "admin insert audio_tracks" ON public.audio_tracks
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());

CREATE POLICY "admin update audio_tracks" ON public.audio_tracks
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "admin delete audio_tracks" ON public.audio_tracks
  FOR DELETE TO authenticated USING (public.is_admin());

CREATE TRIGGER audio_tracks_updated_at
  BEFORE UPDATE ON public.audio_tracks
  FOR EACH ROW EXECUTE FUNCTION system.update_updated_at();

-- ---------------------------------------------------------------------------
-- Daily hints
-- ---------------------------------------------------------------------------

CREATE TABLE public.daily_hints (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  day INTEGER NOT NULL UNIQUE CHECK (day BETWEEN 1 AND 31),
  hint TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.daily_hints ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public read daily_hints" ON public.daily_hints
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "admin insert daily_hints" ON public.daily_hints
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());

CREATE POLICY "admin update daily_hints" ON public.daily_hints
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "admin delete daily_hints" ON public.daily_hints
  FOR DELETE TO authenticated USING (public.is_admin());

CREATE TRIGGER daily_hints_updated_at
  BEFORE UPDATE ON public.daily_hints
  FOR EACH ROW EXECUTE FUNCTION system.update_updated_at();

-- ---------------------------------------------------------------------------
-- Categories (homepage cards)
-- ---------------------------------------------------------------------------

CREATE TABLE public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  img_url TEXT,
  img_key TEXT,
  link TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public read categories" ON public.categories
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "admin insert categories" ON public.categories
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());

CREATE POLICY "admin update categories" ON public.categories
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "admin delete categories" ON public.categories
  FOR DELETE TO authenticated USING (public.is_admin());

CREATE TRIGGER categories_updated_at
  BEFORE UPDATE ON public.categories
  FOR EACH ROW EXECUTE FUNCTION system.update_updated_at();

-- ---------------------------------------------------------------------------
-- Site content (key/value config: hero slides, about, contact, video, etc.)
-- ---------------------------------------------------------------------------

CREATE TABLE public.site_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT NOT NULL UNIQUE,
  value JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public read site_content" ON public.site_content
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "admin insert site_content" ON public.site_content
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());

CREATE POLICY "admin update site_content" ON public.site_content
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "admin delete site_content" ON public.site_content
  FOR DELETE TO authenticated USING (public.is_admin());

CREATE TRIGGER site_content_updated_at
  BEFORE UPDATE ON public.site_content
  FOR EACH ROW EXECUTE FUNCTION system.update_updated_at();

-- ---------------------------------------------------------------------------
-- Grants
-- ---------------------------------------------------------------------------

GRANT USAGE ON SCHEMA public TO anon, authenticated;

GRANT SELECT ON public.schools, public.books, public.audio_tracks,
  public.daily_hints, public.categories, public.site_content
  TO anon, authenticated;

GRANT INSERT, UPDATE, DELETE ON public.schools, public.books, public.audio_tracks,
  public.daily_hints, public.categories, public.site_content
  TO authenticated;

GRANT SELECT ON public.admin_users TO authenticated;
