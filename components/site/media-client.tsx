'use client'

import { useState, useRef, useEffect } from 'react'
import type { AudioTrackRow } from '@/lib/cms/types'

const MediaClient = ({ tracks }: { tracks: AudioTrackRow[] }) => {
  const [current, setCurrent] = useState<AudioTrackRow | null>(tracks[0] ?? null)
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const el = audioRef.current
    if (el && tracks[0]?.url) {
      el.src = tracks[0].url
      el.load()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const play = (track: AudioTrackRow) => {
    const el = audioRef.current
    if (!el) return
    setCurrent(track)
    el.src = track.url ?? ''
    el.load()
    el.play().then(() => setPlaying(true)).catch(() => {})
  }

  const toggle = () => {
    const el = audioRef.current
    if (!el) return
    if (playing) {
      el.pause()
      setPlaying(false)
    } else {
      el.play().then(() => setPlaying(true)).catch(() => {})
    }
  }

  const stop = () => {
    const el = audioRef.current
    if (!el) return
    el.pause()
    el.currentTime = 0
    setPlaying(false)
  }

  const prev = () => {
    const i = tracks.findIndex((t) => t.id === current?.id)
    if (i > 0 && tracks[i - 1]) play(tracks[i - 1])
  }

  const next = () => {
    const i = tracks.findIndex((t) => t.id === current?.id)
    if (i < tracks.length - 1 && tracks[i + 1]) play(tracks[i + 1])
  }

  if (tracks.length === 0) {
    return (
      <section className="container-page pt-28 pb-20 md:pt-36 md:pb-28">
        <p className="text-center text-muted-foreground">No audio tracks available yet.</p>
      </section>
    )
  }

  return (
    <section className="container-page pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="text-center">
        <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
          Listen
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
          Media Center
        </h1>
        <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
          Listen to Preachings, Tafseer, Qur&apos;an Recitation and More!
        </p>
      </div>

      <div className="reveal mx-auto mt-12 max-w-lg">
        {/* Player */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="relative shrink-0">
              <div className={`h-16 w-16 overflow-hidden rounded-full shadow-md ${playing ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }}>
                <img
                  src="/assets/cd.png"
                  alt="CD"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                {!playing && (
                  <div className="h-4 w-4 rounded-full bg-background/60 backdrop-blur-sm" />
                )}
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">{current?.name}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{playing ? 'Now Playing' : 'Paused'}</p>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              onClick={prev}
              className="btn-ghost rounded-xl p-2.5"
              aria-label="Previous"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6zm3.5 6 8.5 6V6z"/></svg>
            </button>

            <button
              onClick={toggle}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md transition-all duration-200 hover:bg-primary/90 hover:shadow-lg active:scale-95"
              aria-label={playing ? 'Pause' : 'Play'}
            >
              {playing ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,3 20,12 6,21"/></svg>
              )}
            </button>

            <button
              onClick={next}
              className="btn-ghost rounded-xl p-2.5"
              aria-label="Next"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
            </button>

            <button
              onClick={stop}
              className="btn-ghost rounded-xl p-2.5"
              aria-label="Stop"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12"/></svg>
            </button>
          </div>
        </div>

        <audio ref={audioRef} />

        {/* Playlist */}
        <div className="mt-5">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Playlist
          </h3>
          <div className="overflow-hidden rounded-xl border border-border">
            {tracks.map((track) => (
              <button
                key={track.id}
                onClick={() => play(track)}
                className={`flex w-full items-center gap-3 px-5 py-3.5 text-left text-sm transition-all duration-200 ${
                  current?.id === track.id
                    ? 'bg-primary/10 font-medium text-primary'
                    : 'hover:bg-muted'
                } ${track.id !== tracks[tracks.length - 1].id ? 'border-b border-border' : ''}`}
              >
                <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium ${
                  current?.id === track.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {track.sort_order}
                </span>
                <span className="flex-1">{track.name}</span>
                {playing && current?.id === track.id && (
                  <span className="flex items-center gap-0.5">
                    <span className="h-3 w-0.5 animate-pulse rounded-full bg-primary" style={{ animationDelay: '0s' }} />
                    <span className="h-2 w-0.5 animate-pulse rounded-full bg-primary" style={{ animationDelay: '0.2s' }} />
                    <span className="h-3 w-0.5 animate-pulse rounded-full bg-primary" style={{ animationDelay: '0.4s' }} />
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default MediaClient
