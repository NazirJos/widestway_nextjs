-- Widestway events (homepage content blocks: articles, photo galleries, videos)
-- Public read (anon), admin-only writes (authenticated + is_admin()).

CREATE TABLE public.events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL DEFAULT 'article' CHECK (type IN ('article', 'gallery', 'video')),
  title TEXT NOT NULL,
  body TEXT,
  cover_url TEXT,
  cover_key TEXT,
  images JSONB NOT NULL DEFAULT '[]'::jsonb,
  video_url TEXT,
  video_key TEXT,
  published BOOLEAN NOT NULL DEFAULT TRUE,
  position INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public read events" ON public.events
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "admin insert events" ON public.events
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());

CREATE POLICY "admin update events" ON public.events
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "admin delete events" ON public.events
  FOR DELETE TO authenticated USING (public.is_admin());

CREATE TRIGGER events_updated_at
  BEFORE UPDATE ON public.events
  FOR EACH ROW EXECUTE FUNCTION system.update_updated_at();

GRANT SELECT ON public.events TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.events TO authenticated;
