'use client'

import { useTransition } from 'react'

export function DeleteButton({
  action,
  label = 'Delete',
}: {
  action: () => Promise<void>
  label?: string
}) {
  const [pending, startTransition] = useTransition()

  function handleClick() {
    if (!confirm(`Are you sure you want to ${label.toLowerCase()} this item? This cannot be undone.`)) return
    startTransition(async () => {
      await action()
    })
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={pending}
      className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-1.5 text-xs font-medium text-destructive transition-colors hover:bg-destructive hover:text-white disabled:opacity-50"
    >
      {pending ? 'Deleting…' : label}
    </button>
  )
}
