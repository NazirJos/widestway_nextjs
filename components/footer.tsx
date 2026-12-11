import Link from 'next/link'
import { menu } from '@/lib/navigation'

const currentYear = new Date().getFullYear()

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-border bg-surface/50">
      <div className="container-page py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3">
              <img src="/assets/logo.png" alt="Widestway" className="h-9 w-9" />
              <span className="text-xl font-semibold tracking-tight">Widestway</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground max-w-xs">
              Islamic Knowledge & Education — guiding you on the widest path through faith, learning, and community.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {menu.slice(0, 5).map((item) => (
                <li key={item.title}>
                  <Link
                    href={item.endpoint}
                    className="text-sm text-muted-foreground transition-all duration-200 hover:text-foreground hover:translate-x-0.5 inline-block"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Connect
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://www.youtube.com/@Widestway"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-sm text-muted-foreground transition-all duration-200 hover:text-foreground"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted transition-colors group-hover:bg-primary/10">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                  </span>
                  YouTube
                </a>
              </li>
              <li>
                <a
                  href="mailto:fdhahkhm@gmail.com"
                  className="group flex items-center gap-3 text-sm text-muted-foreground transition-all duration-200 hover:text-foreground"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted transition-colors group-hover:bg-primary/10">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  </span>
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center text-xs text-muted-foreground">
          &copy; {currentYear} Widestway. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer
