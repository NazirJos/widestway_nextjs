import { createTrackAction, updateTrackAction } from '@/lib/cms/actions'
import type { AudioTrackRow } from '@/lib/cms/types'
import { Card, Field, SubmitButton, inputCls } from '@/components/admin/ui'

export function TrackForm({ track }: { track?: AudioTrackRow }) {
  const action = track ? updateTrackAction : createTrackAction
  return (
    <form action={action} className="space-y-6">
      {track && <input type="hidden" name="id" value={track.id} />}
      <Card className="space-y-5 p-6">
        <Field label="Track Name *">
          <input name="name" required defaultValue={track?.name ?? ''} className={inputCls} />
        </Field>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Audio File" hint="Upload a new MP3, or paste a URL below.">
            <input type="file" name="audio" accept="audio/*,.mp3" className={inputCls} />
          </Field>
          <Field label="Audio URL">
            <input name="url" defaultValue={track?.url ?? ''} className={inputCls} placeholder="https://…" />
          </Field>
        </div>
        <Field label="Sort Order">
          <input name="sortOrder" type="number" defaultValue={track?.sort_order ?? 1} className={inputCls} />
        </Field>
      </Card>
      <div className="flex justify-end">
        <SubmitButton>{track ? 'Save Changes' : 'Add Track'}</SubmitButton>
      </div>
    </form>
  )
}
