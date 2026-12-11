'use client'

import { useState } from 'react'
import type { EventRow, EventType } from '@/lib/cms/types'
import { Card, Field, SubmitButton, inputCls, textareaCls } from '@/components/admin/ui'

const typeOptions: { value: EventType; label: string; hint: string }[] = [
  { value: 'article', label: 'Article', hint: 'Cover image + text' },
  { value: 'gallery', label: 'Photo Gallery', hint: 'Multiple photos' },
  { value: 'video', label: 'Video', hint: 'YouTube embed or MP4' },
]

export function EventForm({
  action,
  event,
}: {
  action: (formData: FormData) => Promise<void>
  event?: EventRow
}) {
  const [type, setType] = useState<EventType>(event?.type ?? 'article')

  return (
    <form action={action} className="space-y-6">
      {event && <input type="hidden" name="id" value={event.id} />}

      <Card className="space-y-5 p-6">
        <Field label="Type *">
          <div className="grid gap-2 sm:grid-cols-3">
            {typeOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setType(option.value)}
                className={`rounded-xl border px-4 py-3 text-left transition-all ${
                  type === option.value
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border bg-card text-foreground/70 hover:border-primary/40'
                }`}
              >
                <span className="block text-sm font-semibold">{option.label}</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">{option.hint}</span>
              </button>
            ))}
          </div>
          <input type="hidden" name="type" value={type} />
        </Field>

        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Title *">
            <input name="title" required defaultValue={event?.title ?? ''} className={inputCls} />
          </Field>
          <Field label="Slug" hint="Leave blank to auto-generate from the title.">
            <input name="slug" defaultValue={event?.slug ?? ''} className={inputCls} placeholder="auto" />
          </Field>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Position" hint="Lower numbers appear higher on the homepage.">
            <input
              name="position"
              type="number"
              defaultValue={event?.position ?? 1}
              className={inputCls}
            />
          </Field>
        </div>

        <Field label="Body">
          <textarea name="body" defaultValue={event?.body ?? ''} className={textareaCls} rows={4} />
        </Field>
      </Card>

      {type === 'article' && (
        <Card className="space-y-5 p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Cover Image</h2>
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Upload image">
              <input type="file" name="cover" accept="image/*" className={inputCls} />
            </Field>
            <Field label="Image URL">
              <input name="coverUrl" defaultValue={event?.cover_url ?? ''} className={inputCls} placeholder="https://…" />
            </Field>
          </div>
        </Card>
      )}

      {type === 'gallery' && (
        <Card className="space-y-5 p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Photos</h2>
          <Field label="Upload photos" hint="You can select multiple images at once.">
            <input
              type="file"
              name="galleryFiles"
              accept="image/*"
              multiple
              className={inputCls}
            />
          </Field>
          <Field label="Photo URLs" hint="One URL per line. Already-uploaded photos appear here.">
            <textarea
              name="galleryUrls"
              defaultValue={(event?.images ?? []).map((img) => img.url).join('\n')}
              className={textareaCls}
              rows={5}
              placeholder={'https://…\nhttps://…'}
            />
          </Field>
        </Card>
      )}

      {type === 'video' && (
        <Card className="space-y-5 p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Video</h2>
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Upload video file" hint="MP4 recommended. Or use a URL below.">
              <input type="file" name="videoFile" accept="video/*" className={inputCls} />
            </Field>
            <Field label="Video URL" hint="YouTube embed URL (youtube.com/embed/…) or direct MP4 link.">
              <input
                name="videoUrl"
                defaultValue={event?.video_url ?? ''}
                className={inputCls}
                placeholder="https://www.youtube.com/embed/…"
              />
            </Field>
          </div>
        </Card>
      )}

      <label className="flex items-center gap-3 text-sm">
        <input
          type="checkbox"
          name="published"
          defaultChecked={event?.published ?? true}
          className="h-4 w-4 rounded border-border accent-primary"
        />
        Published (shown on the homepage)
      </label>

      <div className="flex justify-end">
        <SubmitButton>{event ? 'Save Changes' : 'Add Event'}</SubmitButton>
      </div>
    </form>
  )
}
