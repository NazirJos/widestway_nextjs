import Link from 'next/link'
import { getDailyHints } from '@/lib/cms/queries'
import { deleteHintAction } from '@/lib/cms/actions'
import { EmptyState, ItemRow, PageHeader, SmallLink } from '@/components/admin/ui'
import { DeleteButton } from '@/components/admin/delete-button'

export const metadata = { title: 'Daily Hints · Admin' }

export default async function HintsPage() {
  const hints = await getDailyHints()
  return (
    <div>
      <PageHeader
        title="Daily Hints"
        description="The 31 daily hints shown on the homepage."
        actions={
          <Link
            href="/admin/hints/new"
            className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90"
          >
            Add Hint
          </Link>
        }
      />
      {hints.length === 0 ? (
        <EmptyState message="No hints yet. Add your first hint." />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          {hints.map((hint) => (
            <ItemRow
              key={hint.id}
              title={`Day ${hint.day}`}
              subtitle={hint.hint}
              actions={
                <>
                  <SmallLink href={`/admin/hints/${hint.id}/edit`}>Edit</SmallLink>
                  <DeleteButton action={deleteHintAction.bind(null, hint.id)} />
                </>
              }
            />
          ))}
        </div>
      )}
    </div>
  )
}
