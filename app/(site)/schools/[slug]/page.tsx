import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getSchoolBySlug, getSchools } from '@/lib/cms/queries'

interface Props {
  params: Promise<{ slug: string }>
}

export const dynamicParams = true

export async function generateStaticParams() {
  const schools = await getSchools()
  return schools.map((school) => ({ slug: school.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const school = await getSchoolBySlug(slug)
  if (!school) return {}
  return {
    title: school.title,
    description: school.description ?? undefined,
  }
}

const SchoolDetail = async ({ params }: Props) => {
  const { slug } = await params
  const school = await getSchoolBySlug(slug)
  if (!school) notFound()

  return (
    <section className="container-page pt-28 pb-20 md:pt-36 md:pb-28">
      <Link
        href="/schools"
        className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-all duration-200 hover:text-foreground"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="transition-transform duration-200 group-hover:-translate-x-1"><path d="m15 18-6-6 6-6"/></svg>
        Back to Schools
      </Link>

      <div className="grid gap-8 md:grid-cols-4 md:gap-12">
        <div className="md:col-span-1">
          <div className="overflow-hidden rounded-xl shadow-md">
            <img
              src={school.img_url ?? ''}
              alt={school.title}
              className="w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>

          <div className="mt-6 space-y-4">
            {[
              { label: 'Established', value: school.established },
              { label: 'Motto', value: school.motto, italic: true },
              { label: 'Address', value: school.address },
              { label: 'Email', value: school.email },
              { label: 'Phone', value: school.phone },
            ].map((item) => (
              <div key={item.label} className="border-b border-border pb-3 last:border-0 last:pb-0">
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{item.label}</dt>
                <dd className={`mt-1 text-sm ${item.italic ? 'italic' : ''}`}>{item.value || '—'}</dd>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-3">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">{school.title}</h1>

          <div className="mt-8 space-y-8">
            <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
                Mission
              </span>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">{school.mission}</p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
                Vision
              </span>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">{school.vision}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SchoolDetail
