-- Events: add SEO-friendly slug for detail pages (/events/[slug])
ALTER TABLE public.events ADD COLUMN slug TEXT;

-- Backfill existing rows from the title (table is usually empty, this is for safety).
UPDATE public.events
SET slug = lower(regexp_replace(regexp_replace(title, '[^a-zA-Z0-9]+', '-', 'g'), '(^-|-$)+', '', 'g'))
WHERE slug IS NULL OR slug = '';

ALTER TABLE public.events ALTER COLUMN slug SET NOT NULL;
CREATE UNIQUE INDEX events_slug_unique ON public.events (slug);
