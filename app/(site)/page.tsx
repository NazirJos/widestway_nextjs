import type { Metadata } from 'next'
import { getCategories, getEvents, getHintForDay, getSiteContent } from '@/lib/cms/queries'
import HomeClient from '@/components/site/home-client'

export const metadata: Metadata = {
  title: 'Widestway | Islamic Knowledge & Education',
  description:
    'Discover Islamic knowledge and education at Widestway. Explore schools, library resources, media, and orphanage support rooted in Islamic values.',
}

export default async function HomePage() {
  const today = new Date().getDate()

  const [heroRow, welcomeRow, catEyebrowRow, videoRow, categories, hint, events] = await Promise.all([
    getSiteContent('hero'),
    getSiteContent('welcome'),
    getSiteContent('categories_eyebrow'),
    getSiteContent('video'),
    getCategories(),
    getHintForDay(today),
    getEvents(),
  ])

  const hero = {
    slides:
      (Array.isArray(heroRow?.value.slides) ? heroRow.value.slides : []).filter(
        (s): s is string => typeof s === 'string'
      ) || ['/assets/hero-road.jpg', '/assets/hero-mosque.jpg', '/assets/hero-garden.jpg'],
    badge:
      (typeof heroRow?.value.badge === 'string' && heroRow.value.badge) ||
      'Islamic Knowledge & Education',
    titleLine1: (typeof heroRow?.value.titleLine1 === 'string' && heroRow.value.titleLine1) || 'Widest',
    titleLine2: (typeof heroRow?.value.titleLine2 === 'string' && heroRow.value.titleLine2) || 'way',
    tagline:
      (typeof heroRow?.value.tagline === 'string' && heroRow.value.tagline) ||
      'Discover Islamic Knowledge and Media at Widestway — your gateway to faith, education, and comprehensive Islamic school resources.',
  }

  const welcome = {
    eyebrow: (typeof welcomeRow?.value.eyebrow === 'string' && welcomeRow.value.eyebrow) || 'Welcome',
    title: (typeof welcomeRow?.value.title === 'string' && welcomeRow.value.title) || 'Welcome to WidestWay',
    body:
      (typeof welcomeRow?.value.body === 'string' && welcomeRow.value.body) ||
      "For every way there are wayferers. God's way is the widest while it's wayferers are the wisest.",
  }

  const categoriesEyebrow = {
    eyebrow: (typeof catEyebrowRow?.value.eyebrow === 'string' && catEyebrowRow.value.eyebrow) || 'Explore',
    title: (typeof catEyebrowRow?.value.title === 'string' && catEyebrowRow.value.title) || 'What We Offer',
  }

  const video = {
    eyebrow: (typeof videoRow?.value.eyebrow === 'string' && videoRow.value.eyebrow) || 'Media',
    title: (typeof videoRow?.value.title === 'string' && videoRow.value.title) || 'Explore Islam and Moral Teachings',
    body:
      (typeof videoRow?.value.body === 'string' && videoRow.value.body) ||
      'Explore the moral teachings of Islam and perfect your moral compass on the widestway to guide you to the greatest prosperity of this world and hereafter.',
    embedUrl:
      (typeof videoRow?.value.embedUrl === 'string' && videoRow.value.embedUrl) ||
      'https://www.youtube.com/embed/sSH70aMNsQE',
  }

  return (
    <HomeClient
      hero={hero}
      welcome={welcome}
      categoriesEyebrow={categoriesEyebrow}
      video={video}
      categories={categories}
      hint={hint}
      events={events}
    />
  )
}
