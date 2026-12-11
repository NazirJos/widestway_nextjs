import type { MetadataRoute } from 'next'
import { getEvents, getSchools } from '@/lib/cms/queries'

const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://widestway.org.ng'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/schools`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/orphanage`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/library`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/media`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/contact-us`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.6 },
  ]

  let schoolPages: MetadataRoute.Sitemap = []
  try {
    const schools = await getSchools()
    schoolPages = schools.map((s) => ({
      url: `${baseUrl}/schools/${s.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))
  } catch {
    // fall back to static pages only if the backend is unreachable
  }

  let eventPages: MetadataRoute.Sitemap = []
  try {
    const events = await getEvents()
    eventPages = events.map((e) => ({
      url: `${baseUrl}/events/${e.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }))
  } catch {
    // backend unreachable — skip event URLs
  }

  return [...staticPages, ...schoolPages, ...eventPages]
}
