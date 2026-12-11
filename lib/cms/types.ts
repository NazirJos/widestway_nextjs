export interface SchoolRow {
  id: string
  slug: string
  title: string
  description: string | null
  img_url: string | null
  img_key: string | null
  established: string | null
  motto: string | null
  mission: string | null
  vision: string | null
  address: string | null
  phone: string | null
  email: string | null
  acct_name: string | null
  bank: string | null
  acct_no: string | null
  is_orphanage: boolean
  sort_order: number
  created_at: string
  updated_at: string
}

export interface BookRow {
  id: string
  title: string
  author: string | null
  cover_url: string | null
  cover_key: string | null
  book_url: string | null
  book_key: string | null
  sort_order: number
  created_at: string
  updated_at: string
}

export interface AudioTrackRow {
  id: string
  name: string
  url: string | null
  key: string | null
  sort_order: number
  created_at: string
  updated_at: string
}

export interface HintRow {
  id: string
  day: number
  hint: string
  created_at: string
  updated_at: string
}

export interface CategoryRow {
  id: string
  title: string
  description: string | null
  img_url: string | null
  img_key: string | null
  link: string | null
  sort_order: number
  created_at: string
  updated_at: string
}

export interface SiteContentRow {
  id: string
  key: string
  value: Record<string, unknown>
  created_at: string
  updated_at: string
}

export type EventType = 'article' | 'gallery' | 'video'

export interface EventImage {
  url: string
  key: string | null
}

export interface EventRow {
  id: string
  slug: string
  type: EventType
  title: string
  body: string | null
  cover_url: string | null
  cover_key: string | null
  images: EventImage[]
  video_url: string | null
  video_key: string | null
  published: boolean
  position: number
  created_at: string
  updated_at: string
}

export type SiteContentKey =
  | 'hero'
  | 'welcome'
  | 'categories_eyebrow'
  | 'video'
  | 'about'
  | 'contact'
  | 'orphanage'
