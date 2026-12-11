import Link from 'next/link'
import { getAllEvents } from '@/lib/cms/queries'
import { deleteEventAction } from '@/lib/cms/actions'
import { EmptyState, ItemRow, PageHeader, SmallLink } from '@/components/admin/ui'
import { DeleteButton } from '@/components/admin/delete-button'

export const metadata = { title: 'Events · Admin' }

const typeLabels: Record<string, string> = {
  article: 'Article',
  gallery: 'Photo Gallery',
  video: 'Video',
}

export default async function EventsPage() {
  const events = await getAllEvents()
  return (
    <div>
      <PageHeader
        title="Events"
        description="Homepage content blocks — articles, photo galleries and videos, ordered by position."
        actions={
          <Link
            href="/admin/events/new"
            className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90"
          >
            Add Event
          </Link>
        }
      />
      {events.length === 0 ? (
        <EmptyState message="No events yet. Add your first article, gallery or video." />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          {events.map((event) => (
            <ItemRow
              key={event.id}
              title={event.title}
              subtitle={`${typeLabels[event.type] ?? event.type} · Position ${event.position}${
                event.published ? '' : ' · Hidden'
              } · /events/${event.slug}`}
              actions={
                <>
                  <SmallLink href={`/admin/events/${event.id}/edit`}>Edit</SmallLink>
                  <DeleteButton action={deleteEventAction.bind(null, event.id)} />
                </>
              }
            />
          ))}
        </div>
      )}
    </div>
  )
}
