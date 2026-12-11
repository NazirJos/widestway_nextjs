'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import type { CategoryRow, HintRow, EventRow } from '@/lib/cms/types'

interface HomeClientProps {
  hero: { slides: string[]; badge: string; titleLine1: string; titleLine2: string; tagline: string }
  welcome: { eyebrow: string; title: string; body: string }
  categoriesEyebrow: { eyebrow: string; title: string }
  video: { eyebrow: string; title: string; body: string; embedUrl: string }
  categories: CategoryRow[]
  hint: HintRow | null
  events: EventRow[]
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

function isVideoFile(url: string | null | undefined): boolean {
  return !!url && !url.includes('youtube.com') && !url.includes('youtu.be')
}

const typeLabel: Record<EventRow['type'], string> = {
  article: 'Article',
  gallery: 'Photo Gallery',
  video: 'Video',
}

const HomeClient = ({
  hero,
  welcome,
  categoriesEyebrow,
  video,
  categories,
  hint,
  events,
}: HomeClientProps) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const today = new Date()
  const day = today.getDate()
  const month = today.getMonth() + 1
  const year = today.getFullYear()

  useEffect(() => {
    if (hero.slides.length === 0) return
    const id = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % hero.slides.length)
    }, 6000)
    return () => clearInterval(id)
  }, [hero.slides.length])

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        {hero.slides.map((src, i) => (
          <div
            key={src}
            className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ${
              i === currentIndex ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
            }`}
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black/70" />

        <div className="container-page relative z-10 flex flex-col items-center gap-12 lg:flex-row lg:items-start lg:gap-16">
          <div className="flex-1 max-w-2xl text-center lg:text-left">
            <div className="inline-block animate-fade-in rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white/80 backdrop-blur-sm mb-6">
              {hero.badge}
            </div>
            <h1 className="animate-fade-in-delay-1 text-5xl font-bold leading-[1.1] tracking-tight text-white md:text-6xl lg:text-7xl">
              <span className="bg-gradient-to-r from-emerald-300 to-emerald-500 bg-clip-text text-transparent">
                {hero.titleLine1}
              </span>
              {hero.titleLine2}
            </h1>
            <p className="animate-fade-in-delay-2 mt-6 text-base leading-relaxed text-white/70 md:text-lg">
              {hero.tagline}
            </p>
            <div className="animate-fade-in-delay-3 mt-8 flex flex-wrap items-center gap-4">
              <Link href="/about" className="btn-primary">
                Learn more
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="ml-2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </Link>
              <Link
                href="/schools"
                className="rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/20"
              >
                Our Schools
              </Link>
            </div>
          </div>

          <div className="animate-fade-in-delay-2 w-full max-w-md lg:max-w-sm">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl md:p-8">
              <div className="mb-1 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Daily Hint
                </span>
                <span className="text-xs text-white/50">
                  {day < 10 ? `0${day}` : day}/{month < 10 ? `0${month}` : month}/{year}
                </span>
              </div>
              <p className="mt-4 font-serif text-lg leading-relaxed text-white md:text-xl">
                &ldquo;{hint?.hint ?? "For every way there are wayferers. God's way is the widest while its wayferers are the wisest."}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.03] to-transparent" />
        <div className="container-page reveal relative">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              {welcome.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              {welcome.title}
            </h2>
            <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-primary/30" />
            <p className="mt-6 leading-relaxed text-muted-foreground md:text-lg">{welcome.body}</p>
          </div>
        </div>
      </section>

      {/* Category Cards */}
      <section className="bg-surface py-24 md:py-32">
        <div className="container-page reveal">
          <div className="text-center">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              {categoriesEyebrow.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">{categoriesEyebrow.title}</h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {categories.map((item, i) => (
              <Link
                key={item.id}
                href={item.link ?? '/schools'}
                className={`group relative overflow-hidden rounded-2xl shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl animate-fade-in`}
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div className="aspect-[4/3]">
                  <img
                    src={item.img_url ?? ''}
                    alt={item.title}
                    className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute inset-0 flex flex-col items-center justify-end p-6 text-center text-white">
                  <h3 className="text-xl font-bold tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-sm text-white/70 line-clamp-2">{item.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-5 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-all duration-200 group-hover:bg-primary/80 group-hover:gap-2.5">
                    See more
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* News & Events */}
      {events.length > 0 && (
        <section className="py-24 md:py-32">
          <div className="container-page reveal">
            <div className="text-center">
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
                News &amp; Events
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">Latest Updates</h2>
              <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-primary/30" />
            </div>

            <div className="mt-14 space-y-20">
              {events.map((event) => (
                <div key={event.id}>
                  <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent">
                    {typeLabel[event.type]}
                  </span>
                  <Link
                    href={`/events/${event.slug}`}
                    className="group mt-3 block text-2xl font-bold tracking-tight transition-colors hover:text-primary md:text-3xl"
                  >
                    {event.title}
                  </Link>

                  {event.type === 'article' && (
                    <div className="mt-6 grid items-center gap-8 md:grid-cols-2">
                      {event.cover_url && (
                        <div className="overflow-hidden rounded-2xl shadow-sm">
                          <img
                            src={event.cover_url}
                            alt={event.title}
                            className="h-72 w-full object-cover"
                          />
                        </div>
                      )}
                      <div>
                        <p className="whitespace-pre-line leading-relaxed text-muted-foreground line-clamp-4">
                          {event.body}
                        </p>
                        <Link
                          href={`/events/${event.slug}`}
                          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all"
                        >
                          Read more
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                        </Link>
                      </div>
                    </div>
                  )}

                  {event.type === 'gallery' && (
                    <div className="mt-6 space-y-4">
                      {event.body && (
                        <p className="whitespace-pre-line leading-relaxed text-muted-foreground">{event.body}</p>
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
                    <div className="mt-6 grid items-center gap-8 md:grid-cols-2">
                      <div>
                        {event.body && (
                          <p className="whitespace-pre-line leading-relaxed text-muted-foreground">
                            {event.body}
                          </p>
                        )}
                      </div>
                      <div className="aspect-video overflow-hidden rounded-2xl shadow-lg">
                        {isVideoFile(event.video_url) ? (
                          <video src={event.video_url ?? undefined} controls className="h-full w-full" />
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
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Video Section */}
      <section className="py-24 md:py-32">
        <div className="container-page reveal">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <span className="inline-block rounded-full bg-accent/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent">
                {video.eyebrow}
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">{video.title}</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{video.body}</p>
              <Link href="/media" className="btn-primary mt-6">
                Browse Media
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="ml-2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </Link>
            </div>
            <div className="group aspect-video overflow-hidden rounded-2xl shadow-lg transition-shadow duration-300 hover:shadow-xl">
              <iframe
                className="h-full w-full"
                src={video.embedUrl}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default HomeClient
