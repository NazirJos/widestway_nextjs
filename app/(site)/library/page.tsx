import type { Metadata } from 'next'
import Link from 'next/link'
import { getBooks } from '@/lib/cms/queries'

export const metadata: Metadata = {
  title: 'Library',
  description: 'Browse and download Islamic publications by Abu Hafs — books on Quran miracles, theology, and faith.',
}

const Library = async () => {
  const books = await getBooks()

  return (
    <section className="container-page pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="text-center">
        <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
          Resources
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
          Our Publications
        </h1>
        <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
          Get access to our journals, books, articles and write-ups
        </p>
      </div>

      <div className="reveal mt-12 grid grid-cols-2 gap-5 md:grid-cols-3 md:gap-8">
        {books.map((book) => (
          <Link
            key={book.id}
            href={book.book_url ?? '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-border bg-card p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="aspect-[3/4] overflow-hidden rounded-xl">
              <img
                src={book.cover_url ?? ''}
                alt={book.title}
                className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110"
              />
            </div>
            <div className="mt-4">
              <h3 className="text-sm font-semibold leading-tight group-hover:text-primary transition-colors duration-200">
                {book.title}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">{book.author}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-primary transition-all duration-200 group-hover:gap-2.5">
                Download PDF
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Library
