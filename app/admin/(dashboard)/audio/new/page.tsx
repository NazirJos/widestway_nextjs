import { TrackForm } from '@/components/admin/forms/track-form'
import { LinkButton, PageHeader } from '@/components/admin/ui'

export const metadata = { title: 'New Track · Admin' }

export default function NewTrackPage() {
  return (
    <div>
      <PageHeader title="Add Track" description="Add a new audio track to the media player." actions={<LinkButton href="/admin/audio">Back</LinkButton>} />
      <TrackForm />
    </div>
  )
}
