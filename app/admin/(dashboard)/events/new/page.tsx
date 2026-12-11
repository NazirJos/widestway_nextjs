import { createEventAction } from '@/lib/cms/actions'
import { EventForm } from '@/components/admin/forms/event-form'
import { LinkButton, PageHeader } from '@/components/admin/ui'

export const metadata = { title: 'New Event · Admin' }

export default function NewEventPage() {
  return (
    <div>
      <PageHeader
        title="Add Event"
        description="Create an article, photo gallery or video to display on the homepage."
        actions={<LinkButton href="/admin/events">Back</LinkButton>}
      />
      <EventForm action={createEventAction} />
    </div>
  )
}
