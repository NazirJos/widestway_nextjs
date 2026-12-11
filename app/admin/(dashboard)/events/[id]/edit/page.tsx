import { getAllEvents } from '@/lib/cms/queries'
import { updateEventAction } from '@/lib/cms/actions'
import { EventForm } from '@/components/admin/forms/event-form'
import { LinkButton, PageHeader } from '@/components/admin/ui'

export const metadata = { title: 'Edit Event · Admin' }

export default async function EditEventPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const events = await getAllEvents()
  const event = events.find((e) => e.id === id)

  if (!event) {
    return (
      <div>
        <PageHeader title="Event not found" />
        <LinkButton href="/admin/events">Back to events</LinkButton>
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        title="Edit Event"
        description={`Editing “${event.title}”.`}
        actions={<LinkButton href="/admin/events">Back</LinkButton>}
      />
      <EventForm action={updateEventAction} event={event} />
    </div>
  )
}
