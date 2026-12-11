import { unstable_cache } from 'next/cache'
import { getAnonClient } from './insforge'
import type {
  SchoolRow,
  BookRow,
  AudioTrackRow,
  HintRow,
  CategoryRow,
  SiteContentRow,
  SiteContentKey,
  EventRow,
} from './types'
import { schools as staticSchools, type School } from '@/lib/schools'
import { books as staticBooks, type Book } from '@/lib/books'
import { audio as staticAudio, type AudioTrack } from '@/lib/audio'
import { dailyHint as staticHints, type Hint } from '@/lib/hints'
import { category as staticCategories, type Category } from '@/lib/categories'

export const CMS_TAG = 'cms'

const contentTables = [
  'schools',
  'books',
  'audio_tracks',
  'daily_hints',
  'categories',
  'site_content',
  'events',
] as const

const client = () => getAnonClient()

// ---------------------------------------------------------------------------
// Static fallbacks (used only when the backend is unreachable or empty)
// ---------------------------------------------------------------------------

const mapSchool = (s: School, i: number): SchoolRow => ({
  id: String(s.id),
  slug: slugify(s.title),
  title: s.title,
  description: s.desc,
  img_url: s.imgUrl,
  img_key: null,
  established: s.established,
  motto: s.motto,
  mission: s.mission,
  vision: s.vision,
  address: s.address,
  phone: s.phone,
  email: s.email,
  acct_name: s.acctName,
  bank: s.bank,
  acct_no: s.acctNo,
  is_orphanage: s.id === 2,
  sort_order: i + 1,
  created_at: '',
  updated_at: '',
})

const mapBook = (b: Book): BookRow => ({
  id: String(b.id),
  title: b.title,
  author: b.author,
  cover_url: b.cover,
  cover_key: null,
  book_url: b.book,
  book_key: null,
  sort_order: b.id,
  created_at: '',
  updated_at: '',
})

const mapTrack = (t: AudioTrack): AudioTrackRow => ({
  id: String(t.id),
  name: t.name,
  url: t.url,
  key: null,
  sort_order: t.id,
  created_at: '',
  updated_at: '',
})

const mapHint = (h: Hint): HintRow => ({
  id: String(h.id),
  day: h.id,
  hint: h.hint,
  created_at: '',
  updated_at: '',
})

const mapCategory = (c: Category): CategoryRow => ({
  id: String(c.id),
  title: c.title,
  description: c.desc,
  img_url: c.img,
  img_key: null,
  link: c.link,
  sort_order: c.id,
  created_at: '',
  updated_at: '',
})

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')
}

// ---------------------------------------------------------------------------
// Public queries (tagged so admin edits can invalidate via revalidateTag)
// ---------------------------------------------------------------------------

export const getSchools = unstable_cache(
  async (): Promise<SchoolRow[]> => {
    const { data, error } = await client()
      .database.from('schools')
      .select('*')
      .order('sort_order', { ascending: true })
    if (error || !data || data.length === 0) {
      return staticSchools.map(mapSchool)
    }
    return data as unknown as SchoolRow[]
  },
  ['schools'],
  { tags: [CMS_TAG] }
)

export const getSchoolBySlug = unstable_cache(
  async (slug: string): Promise<SchoolRow | null> => {
    const { data, error } = await client()
      .database.from('schools')
      .select('*')
      .eq('slug', slug)
      .maybeSingle()
    if (error || !data) {
      return staticSchools.map(mapSchool).find((s) => s.slug === slug) ?? null
    }
    return data as unknown as SchoolRow
  },
  ['school-by-slug'],
  { tags: [CMS_TAG] }
)

export const getOrphanage = unstable_cache(
  async (): Promise<SchoolRow | null> => {
    const { data, error } = await client()
      .database.from('schools')
      .select('*')
      .eq('is_orphanage', true)
      .maybeSingle()
    if (error || !data) {
      return staticSchools.map(mapSchool).find((s) => s.is_orphanage) ?? null
    }
    return data as unknown as SchoolRow
  },
  ['orphanage'],
  { tags: [CMS_TAG] }
)

export const getBooks = unstable_cache(
  async (): Promise<BookRow[]> => {
    const { data, error } = await client()
      .database.from('books')
      .select('*')
      .order('sort_order', { ascending: true })
    if (error || !data || data.length === 0) {
      return staticBooks.map(mapBook)
    }
    return data as unknown as BookRow[]
  },
  ['books'],
  { tags: [CMS_TAG] }
)

export const getAudioTracks = unstable_cache(
  async (): Promise<AudioTrackRow[]> => {
    const { data, error } = await client()
      .database.from('audio_tracks')
      .select('*')
      .order('sort_order', { ascending: true })
    if (error || !data || data.length === 0) {
      return staticAudio.map(mapTrack)
    }
    return data as unknown as AudioTrackRow[]
  },
  ['audio'],
  { tags: [CMS_TAG] }
)

export const getDailyHints = unstable_cache(
  async (): Promise<HintRow[]> => {
    const { data, error } = await client()
      .database.from('daily_hints')
      .select('*')
      .order('day', { ascending: true })
    if (error || !data || data.length === 0) {
      return staticHints.map(mapHint)
    }
    return data as unknown as HintRow[]
  },
  ['hints'],
  { tags: [CMS_TAG] }
)

export const getHintForDay = unstable_cache(
  async (day: number): Promise<HintRow | null> => {
    const { data, error } = await client()
      .database.from('daily_hints')
      .select('*')
      .eq('day', day)
      .maybeSingle()
    if (error || !data) {
      return staticHints.map(mapHint).find((h) => h.day === day) ?? null
    }
    return data as unknown as HintRow
  },
  ['hint-for-day'],
  { tags: [CMS_TAG] }
)

export const getCategories = unstable_cache(
  async (): Promise<CategoryRow[]> => {
    const { data, error } = await client()
      .database.from('categories')
      .select('*')
      .order('sort_order', { ascending: true })
    if (error || !data || data.length === 0) {
      return staticCategories.map(mapCategory)
    }
    return data as unknown as CategoryRow[]
  },
  ['categories'],
  { tags: [CMS_TAG] }
)

export const getEvents = unstable_cache(
  async (): Promise<EventRow[]> => {
    const { data, error } = await client()
      .database.from('events')
      .select('*')
      .eq('published', true)
      .order('position', { ascending: true })
    if (error || !data) return []
    return data as unknown as EventRow[]
  },
  ['events'],
  { tags: [CMS_TAG] }
)

export const getAllEvents = unstable_cache(
  async (): Promise<EventRow[]> => {
    const { data, error } = await client()
      .database.from('events')
      .select('*')
      .order('position', { ascending: true })
    if (error || !data) return []
    return data as unknown as EventRow[]
  },
  ['events-all'],
  { tags: [CMS_TAG] }
)

export const getEventBySlug = unstable_cache(
  async (slug: string): Promise<EventRow | null> => {
    const { data, error } = await client()
      .database.from('events')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .maybeSingle()
    if (error || !data) return null
    return data as unknown as EventRow
  },
  ['event-by-slug'],
  { tags: [CMS_TAG] }
)

export const getSiteContent = unstable_cache(
  async (key: SiteContentKey): Promise<SiteContentRow | null> => {
    const { data, error } = await client()
      .database.from('site_content')
      .select('*')
      .eq('key', key)
      .maybeSingle()
    if (error || !data) return null
    return data as unknown as SiteContentRow
  },
  ['site-content'],
  { tags: [CMS_TAG] }
)

export const getContentCounts = unstable_cache(
  async (): Promise<Record<string, number>> => {
    const counts: Record<string, number> = {}
    for (const table of contentTables) {
      const { count, error } = await client()
        .database.from(table)
        .select('id', { count: 'exact', head: true })
      counts[table] = error ? 0 : (count ?? 0)
    }
    return counts
  },
  ['content-counts'],
  { tags: [CMS_TAG] }
)
