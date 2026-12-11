'use client'

const Error = ({ error, reset }: { error: Error; reset: () => void }) => (
  <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 px-4">
    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-destructive"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
    </div>
    <div className="text-center">
      <h2 className="text-2xl font-bold tracking-tight">Something went wrong</h2>
      <p className="mt-2 text-sm text-muted-foreground max-w-md">{error.message}</p>
    </div>
    <button onClick={reset} className="btn-primary">
      Try again
    </button>
  </div>
)

export default Error
