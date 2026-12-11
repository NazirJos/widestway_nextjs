import type { Metadata } from 'next'
import { getSiteContent } from '@/lib/cms/queries'

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about Widestway — our mission, vision, and commitment to Islamic education and community service.',
}

function str(value: Record<string, unknown> | undefined, key: string, fallback = ''): string {
  const v = value?.[key]
  return typeof v === 'string' && v ? v : fallback
}

function paragraphs(value: Record<string, unknown> | undefined): string[] {
  const v = value?.paragraphs
  if (Array.isArray(v)) {
    const strings = v.filter((item): item is string => typeof item === 'string' && !!item)
    if (strings.length > 0) return strings
  }
  return [
    'Welcome to Widestway, your trusted platform for promoting Islamic values and fostering a deeper understanding of faith. At Widestway, we are dedicated to sharing authentic Islamic media, offering resources for spiritual growth, and supporting initiatives that reflect the principles of compassion, education, and community service.',
  ]
}

function features(value: Record<string, unknown> | undefined) {
  const v = value?.features
  if (Array.isArray(v) && v.length > 0) {
    return v
      .filter((item): item is Record<string, unknown> => !!item && typeof item === 'object')
      .map((item) => ({ title: str(item, 'title'), desc: str(item, 'desc') }))
  }
  return [
    { title: 'Islamic Schools', desc: 'We provide detailed information about Islamic schools, their programs, and admission processes, helping families make informed choices for their children&apos;s education.' },
    { title: 'Orphanage Support', desc: 'We extend a helping hand to orphans, offering them care, shelter, and education to build a brighter future.' },
    { title: 'Preaching and Outreach', desc: 'Through interfaith dialogues and educational programs, we aim to bridge gaps, promote understanding, and encourage peaceful coexistence among different religious communities.' },
    { title: 'Media Resources', desc: 'Access a wide array of Islamic teachings, lectures, and content designed to inspire, educate, and guide individuals on their spiritual journey.' },
  ]
}

function stats(value: Record<string, unknown> | undefined) {
  const v = value?.stats
  if (Array.isArray(v) && v.length > 0) {
    return v
      .filter((item): item is Record<string, unknown> => !!item && typeof item === 'object')
      .map((item) => ({ value: str(item, 'value'), suffix: str(item, 'suffix'), label: str(item, 'label') }))
  }
  return [
    { value: '12', suffix: 'years', label: 'Experience' },
    { value: '500+', suffix: '', label: 'Students' },
    { value: '50+', suffix: '', label: 'Projects' },
    { value: '1k+', suffix: '', label: 'Media' },
  ]
}

const About = async () => {
  const row = await getSiteContent('about')
  const value = row?.value

  return (
    <>
      <section className="container-page pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="reveal grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              {str(value, 'eyebrow', 'About Us')}
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              {str(value, 'heading', 'Our Dream is Islamic Faith Enhancement')}
            </h1>
            <div className="mt-2 h-1 w-20 rounded-full bg-primary/30" />

            <div className="mt-8 space-y-4 text-sm leading-relaxed text-muted-foreground md:text-base">
              {paragraphs(value).map((text, i) => (
                <p key={i}>{text}</p>
              ))}
            </div>

            <ul className="mt-8 space-y-5">
              {features(value).map((item) => (
                <li key={item.title} className="flex gap-4">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/20">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-primary"><polyline points="20 6 9 17 4 12"/></svg>
                  </span>
                  <div>
                    <strong className="text-foreground">{item.title}:</strong>{' '}
                    <span className="text-muted-foreground">{item.desc}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div className="overflow-hidden rounded-2xl shadow-md">
              <img
                src={str(value, 'image', '/assets/writing-pattern-blue-font-art-faith-1187531-pxhere.com.jpg')}
                alt="Islamic faith"
                className="w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats(value).map((stat) => (
                <div
                  key={stat.label}
                  className="group rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
                >
                  <div className="text-3xl font-bold tracking-tight text-primary">
                    {stat.value}
                    {stat.suffix && (
                      <span className="ml-1 text-lg font-normal text-muted-foreground">{stat.suffix}</span>
                    )}
                  </div>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default About
