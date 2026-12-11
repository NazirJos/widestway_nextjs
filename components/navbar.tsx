'use client'

import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { menu } from '@/lib/navigation'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dark, setDark] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
  )
  const pathname = usePathname()

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setMenuOpen(false) }, [pathname])

  const toggleDark = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 shadow-sm backdrop-blur-xl dark:bg-neutral-950/90'
          : 'bg-black/25 shadow-[inset_0_-1px_0_rgba(255,255,255,0.08)] backdrop-blur-sm'
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between md:h-20">
        <Link href="/" className="flex items-center gap-2.5">
          <img src="/assets/logo.png" alt="Widestway" className={`h-8 w-8 md:h-9 md:w-9 ${scrolled ? 'dark:brightness-0 dark:invert' : 'brightness-0 invert'}`} />
          <img src="/assets/logo_text.png" alt="Widestway" className={`hidden h-5 sm:block md:h-6 ${scrolled ? 'dark:brightness-0 dark:invert' : 'brightness-0 invert'}`} />
        </Link>

        <div className="hidden items-center gap-0.5 lg:flex">
          {menu.map((item) => {
            const isActive = pathname === item.endpoint
            return (
              <Link
                key={item.title}
                href={item.endpoint}
                target={item.target}
                className={`relative rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? (scrolled
                        ? 'bg-primary/10 text-primary dark:bg-primary/15'
                        : 'bg-white/15 text-white')
                    : (scrolled
                        ? 'text-foreground/60 hover:bg-muted hover:text-foreground'
                        : 'text-white/80 hover:bg-white/10 hover:text-white')
                }`}
              >
                {item.title}
                {isActive && (
                  <span className="absolute -bottom-px left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-primary" />
                )}
              </Link>
            )
          })}
        </div>

        <div className="flex items-center gap-1">
          <Link
            href="/admin"
            className={`rounded-xl p-2.5 transition-all duration-200 ${
              scrolled
                ? 'text-foreground/50 hover:bg-muted hover:text-foreground'
                : 'text-white/70 hover:bg-white/10 hover:text-white'
            }`}
            aria-label="Admin"
            title="Admin"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          </Link>

          <button
            onClick={toggleDark}
            className={`rounded-xl p-2.5 transition-all duration-200 ${
              scrolled
                ? 'text-foreground/50 hover:bg-muted hover:text-foreground'
                : 'text-white/70 hover:bg-white/10 hover:text-white'
            }`}
            aria-label="Toggle dark mode"
          >
            {dark ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            )}
          </button>

          <button
            className={`rounded-xl p-2.5 transition-all duration-200 lg:hidden ${
              scrolled
                ? 'text-foreground/50 hover:bg-muted hover:text-foreground'
                : 'text-white/70 hover:bg-white/10 hover:text-white'
            }`}
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-md lg:hidden" onClick={() => setMenuOpen(false)}>
            <div
              className="fixed right-0 top-0 flex h-full w-80 max-w-full flex-col border-l border-border bg-white p-6 shadow-2xl dark:border-neutral-800 dark:bg-neutral-950"
              onClick={(e) => e.stopPropagation()}
            >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-muted-foreground">Menu</span>
              <button
                className="rounded-xl p-2 transition-colors hover:bg-muted"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="mt-8 flex flex-col gap-1">
              {menu.map((item) => {
                const isActive = pathname === item.endpoint
                return (
                  <Link
                    key={item.title}
                    href={item.endpoint}
                    target={item.target}
                    className={`rounded-xl px-4 py-3 text-base font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-primary/10 text-primary'
                        : 'text-foreground/60 hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    {item.title}
                  </Link>
                )
              })}
            </div>

            <div className="mt-auto border-t border-border pt-6">
              <Link
                href="/admin"
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-foreground/60 transition-all duration-200 hover:bg-muted hover:text-foreground"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                Admin
              </Link>
              <button
                onClick={toggleDark}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-foreground/60 transition-all duration-200 hover:bg-muted hover:text-foreground"
              >
                {dark ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
                )}
                {dark ? 'Light Mode' : 'Dark Mode'}
              </button>
            </div>
            </div>
          </div>,
          document.body
        )}
    </header>
  )
}

export default Navbar
