import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-5 px-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
        <span className="text-2xl font-bold tracking-tighter text-muted-foreground">404</span>
      </div>
      <div className="text-center">
        <h2 className="text-lg font-bold tracking-tight">Not found</h2>
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
          This item doesn&apos;t exist or has been deleted.
        </p>
      </div>
      <Link
        href="/admin"
        className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90"
      >
        Back to Dashboard
      </Link>
    </div>
  )
}
