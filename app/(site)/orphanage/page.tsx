import type { Metadata } from 'next'
import { getOrphanage, getSiteContent } from '@/lib/cms/queries'

export const metadata: Metadata = {
  title: 'Orphanage',
  description: 'Support Guided Dreams Orphanage — provide care, shelter, and education for orphaned children.',
}

function str(value: Record<string, unknown> | undefined, key: string, fallback = ''): string {
  const v = value?.[key]
  return typeof v === 'string' && v ? v : fallback
}

const Orphanage = async () => {
  const [orph, contentRow] = await Promise.all([getOrphanage(), getSiteContent('orphanage')])
  const content = contentRow?.value

  if (!orph) {
    return (
      <section className="container-page pt-28 pb-20 md:pt-36 md:pb-28">
        <p className="text-center text-muted-foreground">Orphanage information is not available yet.</p>
      </section>
    )
  }

  return (
    <section className="container-page pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="mb-8 text-center">
        <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
          {str(content, 'eyebrow', 'Charity')}
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">{orph.title}</h1>
        <p className="mt-2 text-muted-foreground">
          Established: {orph.established} &middot; Motto: <em>{orph.motto}</em>
        </p>
      </div>

      <div className="mx-auto max-w-4xl">
        {/* Donation Card */}
        <div className="reveal relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-800 p-8 shadow-xl md:p-10">
          <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-white/5" />
          <div className="absolute bottom-0 left-0 h-40 w-40 -translate-x-12 translate-y-12 rounded-full bg-white/5" />

          <div className="relative">
            <div className="flex items-center gap-2 text-emerald-200">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
              <span className="text-xs font-semibold uppercase tracking-widest">{str(content, 'supportTitle', 'Support Our Cause')}</span>
            </div>
            <h2 className="mt-3 text-2xl font-bold text-white md:text-3xl">{str(content, 'donationTitle', 'Make a Donation')}</h2>
            <p className="mt-2 text-sm text-emerald-100/80">
              {str(content, 'donationBody', 'Your contributions help provide care, shelter, and education for orphaned children.')}
            </p>

            <div className="mt-6 grid gap-4 rounded-xl bg-white/10 p-5 backdrop-blur-sm sm:grid-cols-3">
              <div>
                <span className="text-xs font-medium uppercase tracking-wider text-emerald-200">Account Number</span>
                <p className="mt-1 text-lg font-bold text-white">{orph.acct_no || '—'}</p>
              </div>
              <div>
                <span className="text-xs font-medium uppercase tracking-wider text-emerald-200">Bank</span>
                <p className="mt-1 text-lg font-bold text-white">{orph.bank || '—'}</p>
              </div>
              <div className="sm:col-span-1">
                <span className="text-xs font-medium uppercase tracking-wider text-emerald-200">Account Name</span>
                <p className="mt-1 text-lg font-bold text-white">{orph.acct_name || '—'}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="reveal mt-12 grid gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="overflow-hidden rounded-xl shadow-md">
              <img
                src={orph.img_url ?? ''}
                alt={orph.title}
                className="w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            <div className="mt-6 space-y-4">
              {[
                { label: 'Address', value: orph.address },
                { label: 'Email', value: orph.email },
                { label: 'Phone', value: orph.phone },
              ].map((item) => (
                <div key={item.label} className="border-b border-border pb-3 last:border-0 last:pb-0">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{item.label}</dt>
                  <dd className="mt-1 text-sm">{item.value || '—'}</dd>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="space-y-8">
              <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
                <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
                  Mission
                </span>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">{orph.mission}</p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
                <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
                  Vision
                </span>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">{orph.vision}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Orphanage
