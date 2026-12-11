'use client'

import { useState, useTransition } from 'react'
import Link from 'next/link'
import {
  completePasswordChangeAction,
  requestPasswordChangeAction,
} from '@/lib/cms/profile-actions'
import { Field, inputCls } from '@/components/admin/ui'

export function PasswordForm({ email }: { email: string }) {
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [newPassword, setNewPassword] = useState('')
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  const handleRequest = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    setMessage(null)
    const formData = new FormData(e.currentTarget)
    setNewPassword(String(formData.get('newPassword') ?? ''))
    startTransition(async () => {
      const result = await requestPasswordChangeAction(formData)
      if (result && 'error' in result && result.error) {
        setError(result.error)
        return
      }
      setStep(2)
      setMessage(`A 6-digit reset code was sent to ${email}.`)
    })
  }

  const handleComplete = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    setMessage(null)
    const formData = new FormData(e.currentTarget)
    formData.set('newPassword', newPassword)
    startTransition(async () => {
      const result = await completePasswordChangeAction(formData)
      if (result && 'error' in result && result.error) {
        setError(result.error)
        return
      }
      setStep(3)
    })
  }

  if (step === 3) {
    return (
      <div className="space-y-4">
        <p className="rounded-lg bg-emerald-500/10 px-4 py-3 text-sm text-emerald-600">
          Password updated. Sign in again with your new password.
        </p>
        <Link
          href="/admin/login"
          className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90"
        >
          Back to sign in
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      {step === 1 ? (
        <form onSubmit={handleRequest} className="space-y-5">
          <Field label="Current password">
            <input
              name="currentPassword"
              type="password"
              required
              autoComplete="current-password"
              className={inputCls}
            />
          </Field>
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="New password" hint="At least 8 characters.">
              <input
                name="newPassword"
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                className={inputCls}
              />
            </Field>
            <Field label="Confirm new password">
              <input
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                className={inputCls}
                onInput={(e) => {
                  const other = e.currentTarget.form?.elements.namedItem(
                    'newPassword'
                  ) as HTMLInputElement | null
                  if (!other) return
                  e.currentTarget.setCustomValidity(
                    other.value === e.currentTarget.value ? '' : 'Passwords do not match.'
                  )
                }}
              />
            </Field>
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isPending}
              className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98] disabled:opacity-60"
            >
              {isPending ? 'Checking…' : 'Send Reset Code'}
            </button>
          </div>
        </form>
      ) : (
        <form onSubmit={handleComplete} className="space-y-5">
          <Field label="6-digit code" hint={`Enter the code emailed to ${email}.`}>
            <input
              name="otp"
              type="text"
              required
              inputMode="numeric"
              maxLength={6}
              pattern="[0-9]{6}"
              autoFocus
              className={inputCls}
              placeholder="123456"
            />
          </Field>
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setStep(1)
                setMessage(null)
                setError(null)
              }}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              ← Back
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98] disabled:opacity-60"
            >
              {isPending ? 'Updating…' : 'Confirm New Password'}
            </button>
          </div>
        </form>
      )}

      {message && (
        <p className="rounded-lg bg-emerald-500/10 px-3 py-2 text-sm text-emerald-600">{message}</p>
      )}
      {error && (
        <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>
      )}
    </div>
  )
}
