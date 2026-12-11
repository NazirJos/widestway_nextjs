'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { signOutAdmin } from '@/lib/cms/auth-actions'

const nav = [
  { title: 'Dashboard', href: '/admin', icon: '▦' },
  { title: 'Schools', href: '/admin/schools', icon: '🏫' },
  { title: 'Books', href: '/admin/books', icon: '📚' },
  { title: 'Audio', href: '/admin/audio', icon: '🎧' },
  { title: 'Daily Hints', href: '/admin/hints', icon: '💡' },
  { title: 'Categories', href: '/admin/categories', icon: '🃏' },
  { title: 'Events', href: '/admin/events', icon: '📅' },
  { title: 'Settings', href: '/admin/settings', icon: '⚙️' },
  { title: 'Profile', href: '/admin/profile', icon: '👤' },
]

export function AdminSidebar({ email, name }: { email: string; name?: string }) {
  const pathname = usePathname()
  const router = useRouter()

  const handleSignOut = async () => {
    await signOutAdmin()
    router.push('/admin/login')
    router.refresh()
  }

  return (
    <aside className="flex w-60 shrink-0 flex-col border-r border-border bg-card">
      <div className="flex items-center gap-2 border-b border-border px-5 py-4">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-sm font-black text-primary-foreground">
          W
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold leading-tight">Widestway</p>
          <p className="text-[11px] text-muted-foreground">Content Manager</p>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto p-3">
        {nav.map((item) => {
          const active =
            item.href === '/admin'
              ? pathname === '/admin'
              : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                active
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <span className="text-base leading-none">{item.icon}</span>
              {item.title}
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-border p-3">
        <div className="flex items-center gap-2 px-3 pb-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
            {(name || email || 'A').charAt(0).toUpperCase()}
          </span>
          <div className="min-w-0">
            {name && <p className="truncate text-xs font-semibold">{name}</p>}
            <p className="truncate text-[11px] text-muted-foreground" title={email}>
              {email}
            </p>
          </div>
        </div>
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          ↗ View site
        </a>
        <button
          onClick={handleSignOut}
          className="mt-0.5 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
        >
          ⎋ Sign out
        </button>
      </div>
    </aside>
  )
}
