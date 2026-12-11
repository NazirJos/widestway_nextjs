'use client'

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-emerald-950 px-4 text-center">
      <p className="text-sm text-emerald-100/80">Something went wrong on the sign-in page.</p>
      <button
        onClick={reset}
        className="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-emerald-400"
      >
        Try again
      </button>
    </div>
  )
}
