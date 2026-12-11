import type { Metadata } from 'next'
import { getSiteContent } from '@/lib/cms/queries'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Widestway — find us on YouTube, email, WhatsApp, or send us a message.',
}

function str(value: Record<string, unknown> | undefined, key: string, fallback = ''): string {
  const v = value?.[key]
  return typeof v === 'string' && v ? v : fallback
}

function channels(value: Record<string, unknown> | undefined) {
  const v = value?.channels
  if (Array.isArray(v) && v.length > 0) {
    return v
      .filter((item): item is Record<string, unknown> => !!item && typeof item === 'object')
      .map((item) => {
        const href = item.href
        return {
          label: str(item, 'label'),
          value: str(item, 'value'),
          href: typeof href === 'string' && href ? href : null,
        }
      })
  }
  return [
    { label: 'YouTube', href: 'https://www.youtube.com/@Widestway', value: 'youtube.com/@Widestway' },
    { label: 'Email', href: 'mailto:fdhahkhm@gmail.com', value: 'fdhahkhm@gmail.com' },
    { label: 'WhatsApp', href: 'https://wa.me/+2348036498629', value: 'Chat on WhatsApp' },
    { label: 'Phone', href: null, value: '+234803 649 8629' },
  ]
}

const icons: Record<string, React.ReactNode> = {
  YouTube: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
  ),
  Email: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
  ),
  WhatsApp: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
  ),
}

const defaultIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
)

const Contact = async () => {
  const row = await getSiteContent('contact')
  const value = row?.value
  const list = channels(value)

  return (
    <section className="container-page pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="text-center">
        <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
          Connect
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
          {str(value, 'heading', 'Get In Touch')}
        </h1>
        <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
          {str(value, 'subtitle', "We'd love to hear from you. Reach out through any of the channels below.")}
        </p>
      </div>

      <div className="reveal mt-12 grid gap-8 md:grid-cols-3">
        {/* Map */}
        <div className="overflow-hidden rounded-2xl shadow-md">
          <iframe
            className="aspect-square w-full"
            src={str(value, 'mapEmbed', 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3084.7934109865564!2d8.89919770372761!3d9.541732824053916!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1053969529000001%3A0x5bde3ae576ec266f!2sIslamic%20Orientation%20Private%20Secondary%20School!5e1!3m2!1sen!2sng!4v1735730429945!5m2!1sen!2sng')}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Contact Details */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Contact Info
          </h3>
          {list.map((item) => {
            const Tag = item.href ? 'a' : 'span'
            return (
              <Tag
                key={item.label}
                href={item.href ?? undefined}
                target={item.href ? '_blank' : undefined}
                rel={item.href ? 'noopener noreferrer' : undefined}
                className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary">
                  {icons[item.label] ?? defaultIcon}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{item.label}</p>
                  <p className="mt-0.5 text-sm font-medium truncate">{item.value}</p>
                </div>
              </Tag>
            )
          })}
        </div>

        {/* Contact Form */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Send a Message
          </h3>
          <form
            action={str(value, 'formspreeAction', 'https://formspree.io/f/xblgqzqj')}
            method="POST"
            className="mt-4 space-y-4"
          >
            <div>
              <label htmlFor="name" className="sr-only">Your Name</label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-all duration-200 placeholder:text-muted-foreground/50 focus:border-primary focus:ring-1 focus:ring-primary/20"
              />
            </div>
            <div>
              <label htmlFor="email" className="sr-only">Your Email</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-all duration-200 placeholder:text-muted-foreground/50 focus:border-primary focus:ring-1 focus:ring-primary/20"
              />
            </div>
            <div>
              <label htmlFor="message" className="sr-only">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Your Message"
                required
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-all duration-200 placeholder:text-muted-foreground/50 focus:border-primary focus:ring-1 focus:ring-primary/20 resize-none"
              />
            </div>
            <button
              type="submit"
              className="btn-primary w-full"
            >
              Send Message
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="ml-2"><line x1="22" y1="2" x2="11" y2="13"/><polyline points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
