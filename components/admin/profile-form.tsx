'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { updateProfileAction } from '@/lib/cms/profile-actions'
import { Field, inputCls } from '@/components/admin/ui'

export function ProfileForm({
  name,
  avatarUrl,
  email,
}: {
  name: string
  avatarUrl: string
  email: string
}) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    const formData = new FormData(e.currentTarget)
    startTransition(async () => {
      const result = await updateProfileAction(formData)
      if (result && 'error' in result && result.error) {
        setError(result.error)
        return
      }
      setSuccess('Profile saved.')
      router.refresh()
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Field label="Email">
        <input value={email} disabled className={inputCls} />
      </Field>
      <Field label="Name" hint="Shown in the sidebar and dashboard.">
        <input name="name" defaultValue={name} className={inputCls} placeholder="Your name" />
      </Field>
      <Field label="Avatar URL" hint="Optional — paste a link to an image.">
        <input
          name="avatarUrl"
          defaultValue={avatarUrl}
          className={inputCls}
          placeholder="https://…"
        />
      </Field>

      {error && (
        <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>
      )}
      {success && (
        <p className="rounded-lg bg-emerald-500/10 px-3 py-2 text-sm text-emerald-600">{success}</p>
      )}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98] disabled:opacity-60"
        >
          {isPending ? 'Saving…' : 'Save Profile'}
        </button>
      </div>
    </form>
  )
}
