import type { Metadata } from 'next'
import Link from 'next/link'
import { getSchools } from '@/lib/cms/queries'

export const metadata: Metadata = {
  title: 'Schools',
  description: 'Explore Islamic schools under Widestway — Quran memorization, Arabic education, and holistic learning.',
}

const Schools = async () => {
  const schools = await getSchools()

  return (
    <section className="container-page pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="text-center">
        <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
          Education
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
          Our Schools
        </h1>
        <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
          Discover the schools and institutions under the Widestway organization.
        </p>
      </div>

      <div className="reveal mt-12 grid gap-6 md:grid-cols-2">
        {schools.map((school, i) => (
          <Link
            key={school.id}
            href={`/schools/${school.slug}`}
            className="group grid overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-3"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <div className="overflow-hidden">
              <img
                src={school.img_url ?? ''}
                alt={school.title}
                className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110"
              />
            </div>
            <div className="flex flex-col justify-center p-5 md:col-span-2">
              <h3 className="text-lg font-semibold tracking-tight">{school.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">{school.description}</p>
              <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-all duration-200 group-hover:gap-2.5">
                Learn more
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Schools
