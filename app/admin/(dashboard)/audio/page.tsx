import Link from 'next/link'
import { getAudioTracks } from '@/lib/cms/queries'
import { deleteTrackAction } from '@/lib/cms/actions'
import { EmptyState, ItemRow, PageHeader, SmallLink } from '@/components/admin/ui'
import { DeleteButton } from '@/components/admin/delete-button'

export const metadata = { title: 'Media · Admin' }

export default async function AudioPage() {
  const tracks = await getAudioTracks()
  return (
    <div>
      <PageHeader
        title="Media"
        description="Manage the audio tracks in the media player."
        actions={
          <Link
            href="/admin/audio/new"
            className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90"
          >
            Add Track
          </Link>
        }
      />
      {tracks.length === 0 ? (
        <EmptyState message="No audio tracks yet. Add your first track." />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          {tracks.map((track) => (
            <ItemRow
              key={track.id}
              title={track.name}
              subtitle={track.url ?? `Order ${track.sort_order}`}
              actions={
                <>
                  <SmallLink href={`/admin/audio/${track.id}/edit`}>Edit</SmallLink>
                  <DeleteButton action={deleteTrackAction.bind(null, track.id)} />
                </>
              }
            />
          ))}
        </div>
      )}
    </div>
  )
}
