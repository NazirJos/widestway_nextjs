import Link from 'next/link'

const NotFound = () => (
  <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 px-4">
    <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-muted">
      <span className="text-4xl font-bold tracking-tighter text-muted-foreground">404</span>
    </div>
    <div className="text-center">
      <h2 className="text-2xl font-bold tracking-tight">Page not found</h2>
      <p className="mt-2 text-sm text-muted-foreground max-w-sm">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
    </div>
    <Link href="/" className="btn-primary">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="mr-2"><path d="m15 18-6-6 6-6"/></svg>
      Go home
    </Link>
  </div>
)

export default NotFound
