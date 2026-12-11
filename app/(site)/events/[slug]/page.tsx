import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getEventBySlug, getEvents } from '@/lib/cms/queries'

interface Props {
  params: Promise<{ slug: string }>
}

export const dynamicParams = true

export async function generateStaticParams() {
  const events = await getEvents()
  return events.map((event) => ({ slug: event.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const event = await getEventBySlug(slug)
  if (!event) return {}
  return {
    title: `${event.title} · Widestway`,
    description: event.body ?? undefined,
  }
}

function toEmbedUrl(url: string | null | undefined): string {
  if (!url) return ''
  if (url.includes('youtube.com/embed/')) return url
  const watch = url.match(/youtube\.com\/watch\?v=([\w-]+)/)
  if (watch) return `https://www.youtube.com/embed/${watch[1]}`
  const short = url.match(/youtu\.be\/([\w-]+)/)
  if (short) return `https://www.youtube.com/embed/${short[1]}`
  return url
}

const typeLabel: Record<string, string> = {
  article: 'Article',
  gallery: 'Photo Gallery',
  video: 'Video',
}

const EventDetail = async ({ params }: Props) => {
  const { slug } = await params
  const event = await getEventBySlug(slug)
  if (!event) notFound()

  return (
    <section className="container-page pt-28 pb-20 md:pt-36 md:pb-28">
      <Link
        href="/"
        className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-all duration-200 hover:text-foreground"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="transition-transform duration-200 group-hover:-translate-x-1"><path d="m15 18-6-6 6-6"/></svg>
        Back to Home
      </Link>

      <div className="mx-auto max-w-4xl">
        <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent">
          {typeLabel[event.type] ?? event.type}
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">{event.title}</h1>

        {event.type === 'article' && (
          <div className="mt-8 space-y-8">
            {event.cover_url && (
              <div className="overflow-hidden rounded-2xl shadow-lg">
                <img src={event.cover_url} alt={event.title} className="w-full object-cover" />
              </div>
            )}
            {event.body && (
              <p className="whitespace-pre-line text-base leading-relaxed text-muted-foreground md:text-lg">
                {event.body}
              </p>
            )}
          </div>
        )}

        {event.type === 'gallery' && (
          <div className="mt-8 space-y-6">
            {event.body && (
              <p className="whitespace-pre-line leading-relaxed text-muted-foreground md:text-lg">{event.body}</p>
            )}
            {event.images.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {event.images.map((image, i) => (
                  <div key={i} className="overflow-hidden rounded-2xl shadow-sm">
                    <img
                      src={image.url}
                      alt={`${event.title} ${i + 1}`}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {event.type === 'video' && (
          <div className="mt-8 space-y-6">
            <div className="aspect-video overflow-hidden rounded-2xl shadow-lg">
              {event.video_url && !toEmbedUrl(event.video_url).includes('youtube.com') && !event.video_url.includes('youtu.be') ? (
                <video src={event.video_url} controls className="h-full w-full" />
              ) : (
                <iframe
                  className="h-full w-full"
                  src={toEmbedUrl(event.video_url)}
                  title={event.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
            {event.body && (
              <p className="whitespace-pre-line leading-relaxed text-muted-foreground md:text-lg">{event.body}</p>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

export default EventDetail
