import Link from 'next/link'
import { getContentCounts } from '@/lib/cms/queries'

const cards = [
  { key: 'schools', label: 'Schools', href: '/admin/schools', hint: 'Schools & orphanage entries' },
  { key: 'books', label: 'Books', href: '/admin/books', hint: 'Library downloads' },
  { key: 'audio_tracks', label: 'Audio tracks', href: '/admin/audio', hint: 'Media player playlist' },
  { key: 'daily_hints', label: 'Daily hints', href: '/admin/hints', hint: 'Day-of-month hints' },
  { key: 'categories', label: 'Categories', href: '/admin/categories', hint: 'Homepage category cards' },
  { key: 'site_content', label: 'Site content', href: '/admin/settings', hint: 'Hero, about, contact, video' },
] as const

export default async function DashboardPage() {
  const counts = await getContentCounts()

  return (
    <div className="mx-auto max-w-4xl">
      <header className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage the content displayed across the Widestway website.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.key}
            href={card.href}
            className="group rounded-2xl border border-border bg-card p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">{card.label}</span>
              <span className="text-2xl font-bold tracking-tight text-primary">
                {counts[card.key] ?? 0}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{card.hint}</p>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
              Manage →
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
