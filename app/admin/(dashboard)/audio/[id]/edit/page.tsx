import { notFound } from 'next/navigation'
import { getAudioTracks } from '@/lib/cms/queries'
import { TrackForm } from '@/components/admin/forms/track-form'
import { LinkButton, PageHeader } from '@/components/admin/ui'

export const metadata = { title: 'Edit Track · Admin' }

export default async function EditTrackPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const tracks = await getAudioTracks()
  const track = tracks.find((t) => t.id === id)
  if (!track) notFound()
  return (
    <div>
      <PageHeader title={`Edit: ${track.name}`} actions={<LinkButton href="/admin/audio">Back</LinkButton>} />
      <TrackForm track={track} />
    </div>
  )
}
