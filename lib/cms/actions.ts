'use server'

import { revalidatePath, updateTag } from 'next/cache'
import { redirect } from 'next/navigation'
import { getAdminClient } from './insforge'
import { requireAdmin } from './auth'
import { CMS_TAG } from './queries'
import type { SiteContentKey } from './types'

// ---------------------------------------------------------------------------
// Form helpers
// ---------------------------------------------------------------------------

function formStr(formData: FormData, key: string): string {
  const value = formData.get(key)
  return typeof value === 'string' ? value : ''
}

function formNullable(formData: FormData, key: string): string | null {
  const value = formStr(formData, key).trim()
  return value ? value : null
}

function formInt(formData: FormData, key: string): number {
  const parsed = Number.parseInt(formStr(formData, key), 10)
  return Number.isFinite(parsed) ? parsed : 0
}

function formBool(formData: FormData, key: string): boolean {
  return formStr(formData, key) === 'on' || formStr(formData, key) === 'true'
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')
    .slice(0, 80)
}

async function afterMutate() {
  updateTag(CMS_TAG)
  revalidatePath('/admin', 'layout')
}

// ---------------------------------------------------------------------------
// Storage helpers
// ---------------------------------------------------------------------------

async function uploadFile(
  formData: FormData,
  fieldName: string,
  bucket: string,
  folder: string
): Promise<{ url: string; key: string } | null> {
  const file = formData.get(fieldName)
  if (!(file instanceof File) || file.size === 0) return null
  const safeName = file.name.toLowerCase().replace(/[^a-z0-9.\-]+/g, '-')
  const key = `${folder}/${Date.now()}-${safeName}`
  const { data, error } = await getAdminClient().storage.from(bucket).upload(key, file)
  if (error || !data) {
    throw new Error(`Upload failed (${bucket}/${key}): ${error?.message ?? 'unknown error'}`)
  }
  return { url: data.url, key: data.key }
}

async function uploadFiles(
  formData: FormData,
  fieldName: string,
  bucket: string,
  folder: string
): Promise<{ url: string; key: string }[]> {
  const files = formData
    .getAll(fieldName)
    .filter((f): f is File => f instanceof File && f.size > 0)
  const results: { url: string; key: string }[] = []
  for (const file of files) {
    const safeName = file.name.toLowerCase().replace(/[^a-z0-9.\-]+/g, '-')
    const key = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeName}`
    const { data, error } = await getAdminClient().storage.from(bucket).upload(key, file)
    if (error || !data) {
      throw new Error(`Upload failed (${bucket}/${key}): ${error?.message ?? 'unknown error'}`)
    }
    results.push({ url: data.url, key: data.key })
  }
  return results
}

async function deleteStored(keys: (string | null)[]) {
  const existing = keys.filter((k): k is string => !!k)
  if (existing.length === 0) return
  const byBucket: Record<string, string[]> = {}
  for (const key of existing) {
    const bucket = key.startsWith('books/') ? 'books' : key.startsWith('audio/') ? 'audio' : 'images'
    ;(byBucket[bucket] ??= []).push(key)
  }
  const client = getAdminClient()
  for (const [bucket, paths] of Object.entries(byBucket)) {
    const { error } = await client.storage.from(bucket).remove(paths)
    if (error) console.warn(`Failed to delete files from ${bucket}:`, error.message)
  }
}

// ---------------------------------------------------------------------------
// Schools
// ---------------------------------------------------------------------------

export async function createSchoolAction(formData: FormData) {
  await requireAdmin()
  const title = formStr(formData, 'title').trim()
  if (!title) throw new Error('Title is required')

  const img = await uploadFile(formData, 'img', 'images', 'schools')

  const { error } = await getAdminClient().database.from('schools').insert([
    {
      slug: slugify(formStr(formData, 'slug') || title),
      title,
      description: formNullable(formData, 'description'),
      img_url: img?.url ?? formNullable(formData, 'imgUrl'),
      img_key: img?.key ?? null,
      established: formNullable(formData, 'established'),
      motto: formNullable(formData, 'motto'),
      mission: formNullable(formData, 'mission'),
      vision: formNullable(formData, 'vision'),
      address: formNullable(formData, 'address'),
      phone: formNullable(formData, 'phone'),
      email: formNullable(formData, 'email'),
      acct_name: formNullable(formData, 'acctName'),
      bank: formNullable(formData, 'bank'),
      acct_no: formNullable(formData, 'acctNo'),
      is_orphanage: formBool(formData, 'isOrphanage'),
      sort_order: formInt(formData, 'sortOrder'),
    },
  ])
  if (error) throw new Error(`Create failed: ${error.message}`)
  await afterMutate()
  redirect('/admin/schools')
}

export async function updateSchoolAction(formData: FormData) {
  await requireAdmin()
  const id = formStr(formData, 'id')
  if (!id) throw new Error('Missing id')
  const title = formStr(formData, 'title').trim()
  if (!title) throw new Error('Title is required')

  const img = await uploadFile(formData, 'img', 'images', 'schools')

  const { error, data } = await getAdminClient()
    .database.from('schools')
    .select('img_key')
    .eq('id', id)
    .maybeSingle()
  if (error) throw new Error(`Fetch failed: ${error.message}`)
  const previousImg = (data as { img_key: string | null } | null)?.img_key ?? null

  const imgUrl = img?.url ?? formNullable(formData, 'imgUrl')

  const { error: updateError } = await getAdminClient()
    .database.from('schools')
    .update({
      slug: slugify(formStr(formData, 'slug') || title),
      title,
      description: formNullable(formData, 'description'),
      img_url: imgUrl ?? undefined,
      img_key: img?.key ?? undefined,
      established: formNullable(formData, 'established'),
      motto: formNullable(formData, 'motto'),
      mission: formNullable(formData, 'mission'),
      vision: formNullable(formData, 'vision'),
      address: formNullable(formData, 'address'),
      phone: formNullable(formData, 'phone'),
      email: formNullable(formData, 'email'),
      acct_name: formNullable(formData, 'acctName'),
      bank: formNullable(formData, 'bank'),
      acct_no: formNullable(formData, 'acctNo'),
      is_orphanage: formBool(formData, 'isOrphanage'),
      sort_order: formInt(formData, 'sortOrder'),
    })
    .eq('id', id)
  if (updateError) throw new Error(`Update failed: ${updateError.message}`)

  if (img && previousImg && previousImg !== img.key) await deleteStored([previousImg])
  await afterMutate()
  redirect('/admin/schools')
}

export async function deleteSchoolAction(id: string) {
  await requireAdmin()
  const { data, error } = await getAdminClient()
    .database.from('schools')
    .select('img_key')
    .eq('id', id)
    .maybeSingle()
  if (error) throw new Error(`Fetch failed: ${error.message}`)
  const { error: deleteError } = await getAdminClient().database.from('schools').delete().eq('id', id)
  if (deleteError) throw new Error(`Delete failed: ${deleteError.message}`)
  await deleteStored([(data as { img_key: string | null } | null)?.img_key ?? null])
  await afterMutate()
}

// ---------------------------------------------------------------------------
// Books
// ---------------------------------------------------------------------------

export async function createBookAction(formData: FormData) {
  await requireAdmin()
  const title = formStr(formData, 'title').trim()
  if (!title) throw new Error('Title is required')

  const cover = await uploadFile(formData, 'cover', 'images', 'books')
  const book = await uploadFile(formData, 'book', 'books', 'books')

  const { error } = await getAdminClient().database.from('books').insert([
    {
      title,
      author: formNullable(formData, 'author'),
      cover_url: cover?.url ?? formNullable(formData, 'coverUrl'),
      cover_key: cover?.key ?? null,
      book_url: book?.url ?? formNullable(formData, 'bookUrl'),
      book_key: book?.key ?? null,
      sort_order: formInt(formData, 'sortOrder'),
    },
  ])
  if (error) throw new Error(`Create failed: ${error.message}`)
  await afterMutate()
  redirect('/admin/books')
}

export async function updateBookAction(formData: FormData) {
  await requireAdmin()
  const id = formStr(formData, 'id')
  if (!id) throw new Error('Missing id')
  const title = formStr(formData, 'title').trim()
  if (!title) throw new Error('Title is required')

  const cover = await uploadFile(formData, 'cover', 'images', 'books')
  const book = await uploadFile(formData, 'book', 'books', 'books')

  const { data } = await getAdminClient()
    .database.from('books')
    .select('cover_key,book_key')
    .eq('id', id)
    .maybeSingle()
  const previous = (data as { cover_key: string | null; book_key: string | null } | null) ?? {
    cover_key: null,
    book_key: null,
  }

  const { error } = await getAdminClient()
    .database.from('books')
    .update({
      title,
      author: formNullable(formData, 'author'),
      cover_url: (cover?.url ?? formNullable(formData, 'coverUrl')) ?? undefined,
      cover_key: cover?.key ?? undefined,
      book_url: (book?.url ?? formNullable(formData, 'bookUrl')) ?? undefined,
      book_key: book?.key ?? undefined,
      sort_order: formInt(formData, 'sortOrder'),
    })
    .eq('id', id)
  if (error) throw new Error(`Update failed: ${error.message}`)

  if (cover && previous.cover_key && previous.cover_key !== cover.key) await deleteStored([previous.cover_key])
  if (book && previous.book_key && previous.book_key !== book.key) await deleteStored([previous.book_key])
  await afterMutate()
  redirect('/admin/books')
}

export async function deleteBookAction(id: string) {
  await requireAdmin()
  const { data, error } = await getAdminClient()
    .database.from('books')
    .select('cover_key,book_key')
    .eq('id', id)
    .maybeSingle()
  if (error) throw new Error(`Fetch failed: ${error.message}`)
  const { error: deleteError } = await getAdminClient().database.from('books').delete().eq('id', id)
  if (deleteError) throw new Error(`Delete failed: ${deleteError.message}`)
  const row = data as { cover_key: string | null; book_key: string | null } | null
  await deleteStored([row?.cover_key ?? null, row?.book_key ?? null])
  await afterMutate()
}

// ---------------------------------------------------------------------------
// Audio tracks
// ---------------------------------------------------------------------------

export async function createTrackAction(formData: FormData) {
  await requireAdmin()
  const name = formStr(formData, 'name').trim()
  if (!name) throw new Error('Name is required')

  const audio = await uploadFile(formData, 'audio', 'audio', 'audio')

  const { error } = await getAdminClient().database.from('audio_tracks').insert([
    {
      name,
      url: audio?.url ?? formNullable(formData, 'url'),
      key: audio?.key ?? null,
      sort_order: formInt(formData, 'sortOrder'),
    },
  ])
  if (error) throw new Error(`Create failed: ${error.message}`)
  await afterMutate()
  redirect('/admin/audio')
}

export async function updateTrackAction(formData: FormData) {
  await requireAdmin()
  const id = formStr(formData, 'id')
  if (!id) throw new Error('Missing id')
  const name = formStr(formData, 'name').trim()
  if (!name) throw new Error('Name is required')

  const audio = await uploadFile(formData, 'audio', 'audio', 'audio')

  const { data } = await getAdminClient()
    .database.from('audio_tracks')
    .select('key')
    .eq('id', id)
    .maybeSingle()
  const previousKey = (data as { key: string | null } | null)?.key ?? null

  const { error } = await getAdminClient()
    .database.from('audio_tracks')
    .update({
      name,
      url: audio?.url ?? formNullable(formData, 'url'),
      key: audio?.key ?? null,
      sort_order: formInt(formData, 'sortOrder'),
    })
    .eq('id', id)
  if (error) throw new Error(`Update failed: ${error.message}`)

  if (audio && previousKey && previousKey !== audio.key) await deleteStored([previousKey])
  await afterMutate()
  redirect('/admin/audio')
}

export async function deleteTrackAction(id: string) {
  await requireAdmin()
  const { data, error } = await getAdminClient()
    .database.from('audio_tracks')
    .select('key')
    .eq('id', id)
    .maybeSingle()
  if (error) throw new Error(`Fetch failed: ${error.message}`)
  const { error: deleteError } = await getAdminClient().database.from('audio_tracks').delete().eq('id', id)
  if (deleteError) throw new Error(`Delete failed: ${deleteError.message}`)
  await deleteStored([(data as { key: string | null } | null)?.key ?? null])
  await afterMutate()
}

// ---------------------------------------------------------------------------
// Daily hints
// ---------------------------------------------------------------------------

export async function createHintAction(formData: FormData) {
  await requireAdmin()
  const hint = formStr(formData, 'hint').trim()
  const day = formInt(formData, 'day')
  if (!hint) throw new Error('Hint is required')
  if (day < 1 || day > 31) throw new Error('Day must be between 1 and 31')

  const { error } = await getAdminClient().database.from('daily_hints').insert([{ day, hint }])
  if (error) throw new Error(`Create failed: ${error.message}`)
  await afterMutate()
  redirect('/admin/hints')
}

export async function updateHintAction(formData: FormData) {
  await requireAdmin()
  const id = formStr(formData, 'id')
  if (!id) throw new Error('Missing id')
  const hint = formStr(formData, 'hint').trim()
  const day = formInt(formData, 'day')
  if (!hint) throw new Error('Hint is required')
  if (day < 1 || day > 31) throw new Error('Day must be between 1 and 31')

  const { error } = await getAdminClient()
    .database.from('daily_hints')
    .update({ day, hint })
    .eq('id', id)
  if (error) throw new Error(`Update failed: ${error.message}`)
  await afterMutate()
  redirect('/admin/hints')
}

export async function deleteHintAction(id: string) {
  await requireAdmin()
  const { error } = await getAdminClient().database.from('daily_hints').delete().eq('id', id)
  if (error) throw new Error(`Delete failed: ${error.message}`)
  await afterMutate()
}

// ---------------------------------------------------------------------------
// Categories
// ---------------------------------------------------------------------------

export async function createCategoryAction(formData: FormData) {
  await requireAdmin()
  const title = formStr(formData, 'title').trim()
  if (!title) throw new Error('Title is required')

  const img = await uploadFile(formData, 'img', 'images', 'categories')

  const { error } = await getAdminClient().database.from('categories').insert([
    {
      title,
      description: formNullable(formData, 'description'),
      img_url: img?.url ?? formNullable(formData, 'imgUrl'),
      img_key: img?.key ?? null,
      link: formNullable(formData, 'link'),
      sort_order: formInt(formData, 'sortOrder'),
    },
  ])
  if (error) throw new Error(`Create failed: ${error.message}`)
  await afterMutate()
  redirect('/admin/categories')
}

export async function updateCategoryAction(formData: FormData) {
  await requireAdmin()
  const id = formStr(formData, 'id')
  if (!id) throw new Error('Missing id')
  const title = formStr(formData, 'title').trim()
  if (!title) throw new Error('Title is required')

  const img = await uploadFile(formData, 'img', 'images', 'categories')

  const { data } = await getAdminClient()
    .database.from('categories')
    .select('img_key')
    .eq('id', id)
    .maybeSingle()
  const previousImg = (data as { img_key: string | null } | null)?.img_key ?? null

  const { error } = await getAdminClient()
    .database.from('categories')
    .update({
      title,
      description: formNullable(formData, 'description'),
      img_url: img?.url ?? formNullable(formData, 'imgUrl'),
      img_key: img?.key ?? null,
      link: formNullable(formData, 'link'),
      sort_order: formInt(formData, 'sortOrder'),
    })
    .eq('id', id)
  if (error) throw new Error(`Update failed: ${error.message}`)

  if (img && previousImg && previousImg !== img.key) await deleteStored([previousImg])
  await afterMutate()
  redirect('/admin/categories')
}

export async function deleteCategoryAction(id: string) {
  await requireAdmin()
  const { data, error } = await getAdminClient()
    .database.from('categories')
    .select('img_key')
    .eq('id', id)
    .maybeSingle()
  if (error) throw new Error(`Fetch failed: ${error.message}`)
  const { error: deleteError } = await getAdminClient().database.from('categories').delete().eq('id', id)
  if (deleteError) throw new Error(`Delete failed: ${deleteError.message}`)
  await deleteStored([(data as { img_key: string | null } | null)?.img_key ?? null])
  await afterMutate()
}

// ---------------------------------------------------------------------------
// Events (homepage content blocks: articles, galleries, videos)
// ---------------------------------------------------------------------------

const EVENT_TYPES = ['article', 'gallery', 'video'] as const

function eventType(formData: FormData) {
  const type = formStr(formData, 'type')
  return EVENT_TYPES.includes(type as (typeof EVENT_TYPES)[number])
    ? (type as (typeof EVENT_TYPES)[number])
    : 'article'
}

function parseGalleryItems(urlsText: string) {
  return linesToArray(urlsText).map((url) => ({ url, key: null as string | null }))
}

export async function createEventAction(formData: FormData) {
  await requireAdmin()
  const title = formStr(formData, 'title').trim()
  if (!title) throw new Error('Title is required')
  const type = eventType(formData)

  const cover = await uploadFile(formData, 'cover', 'images', 'events')
  const galleryUploads = await uploadFiles(formData, 'galleryFiles', 'images', 'events')
  const video = await uploadFile(formData, 'videoFile', 'images', 'events')

  const { error } = await getAdminClient().database.from('events').insert([
    {
      slug: slugify(formStr(formData, 'slug') || title),
      type,
      title,
      body: formNullable(formData, 'body'),
      cover_url: cover?.url ?? formNullable(formData, 'coverUrl'),
      cover_key: cover?.key ?? null,
      images: [...parseGalleryItems(formStr(formData, 'galleryUrls')), ...galleryUploads],
      video_url: video?.url ?? formNullable(formData, 'videoUrl'),
      video_key: video?.key ?? null,
      published: formBool(formData, 'published'),
      position: formInt(formData, 'position'),
    },
  ])
  if (error) throw new Error(`Create failed: ${error.message}`)
  await afterMutate()
  redirect('/admin/events')
}

export async function updateEventAction(formData: FormData) {
  await requireAdmin()
  const id = formStr(formData, 'id')
  if (!id) throw new Error('Missing id')
  const title = formStr(formData, 'title').trim()
  if (!title) throw new Error('Title is required')
  const type = eventType(formData)

  const cover = await uploadFile(formData, 'cover', 'images', 'events')
  const galleryUploads = await uploadFiles(formData, 'galleryFiles', 'images', 'events')
  const video = await uploadFile(formData, 'videoFile', 'images', 'events')

  const { data } = await getAdminClient()
    .database.from('events')
    .select('cover_key, video_key, images')
    .eq('id', id)
    .maybeSingle()
  const previous = (data as {
    cover_key: string | null
    video_key: string | null
    images: { url: string; key: string | null }[]
  } | null) ?? { cover_key: null, video_key: null, images: [] }

  const images = [...parseGalleryItems(formStr(formData, 'galleryUrls')), ...galleryUploads]

  const { error } = await getAdminClient()
    .database.from('events')
    .update({
      slug: slugify(formStr(formData, 'slug') || title),
      type,
      title,
      body: formNullable(formData, 'body'),
      cover_url: (cover?.url ?? formNullable(formData, 'coverUrl')) ?? undefined,
      cover_key: cover?.key ?? undefined,
      images,
      video_url: (video?.url ?? formNullable(formData, 'videoUrl')) ?? undefined,
      video_key: video?.key ?? undefined,
      published: formBool(formData, 'published'),
      position: formInt(formData, 'position'),
    })
    .eq('id', id)
  if (error) throw new Error(`Update failed: ${error.message}`)

  const keptKeys = new Set([
    cover?.key,
    video?.key,
    ...galleryUploads.map((u) => u.key),
    ...images.map((i) => i.key),
  ])
  const stale: string[] = []
  if (previous.cover_key && !keptKeys.has(previous.cover_key)) stale.push(previous.cover_key)
  if (previous.video_key && !keptKeys.has(previous.video_key)) stale.push(previous.video_key)
  for (const img of previous.images) {
    if (img.key && !keptKeys.has(img.key)) stale.push(img.key)
  }
  await deleteStored(stale)
  await afterMutate()
  redirect('/admin/events')
}

export async function deleteEventAction(id: string) {
  await requireAdmin()
  const { data, error } = await getAdminClient()
    .database.from('events')
    .select('cover_key, video_key, images')
    .eq('id', id)
    .maybeSingle()
  if (error) throw new Error(`Fetch failed: ${error.message}`)
  const { error: deleteError } = await getAdminClient().database.from('events').delete().eq('id', id)
  if (deleteError) throw new Error(`Delete failed: ${deleteError.message}`)
  const row = data as {
    cover_key: string | null
    video_key: string | null
    images: { key: string | null }[]
  } | null
  const keys = [row?.cover_key ?? null, row?.video_key ?? null]
  if (row) for (const img of row.images) keys.push(img.key)
  await deleteStored(keys)
  await afterMutate()
}

// ---------------------------------------------------------------------------
// Site content (settings)
// ---------------------------------------------------------------------------

async function upsertSiteContent(key: SiteContentKey, value: Record<string, unknown>) {
  await requireAdmin()
  const { data, error } = await getAdminClient()
    .database.from('site_content')
    .select('id')
    .eq('key', key)
    .maybeSingle()
  if (error) throw new Error(`Fetch failed: ${error.message}`)

  const { error: upsertError } = data
    ? await getAdminClient()
        .database.from('site_content')
        .update({ value })
        .eq('id', data.id)
    : await getAdminClient().database.from('site_content').insert([{ key, value }])
  if (upsertError) throw new Error(`Save failed: ${upsertError.message}`)
}

function linesToArray(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
}

export async function updateHeroAction(formData: FormData) {
  await requireAdmin()
  const uploaded = await uploadFiles(formData, 'slidesFiles', 'images', 'site')
  const value = {
    slides: [...linesToArray(formStr(formData, 'slides')), ...uploaded.map((u) => u.url)],
    badge: formNullable(formData, 'badge'),
    titleLine1: formNullable(formData, 'titleLine1'),
    titleLine2: formNullable(formData, 'titleLine2'),
    tagline: formNullable(formData, 'tagline'),
  }
  await upsertSiteContent('hero', value)
  await afterMutate()
  redirect('/admin/settings#hero')
}

export async function updateWelcomeAction(formData: FormData) {
  await requireAdmin()
  const value = {
    eyebrow: formNullable(formData, 'eyebrow'),
    title: formNullable(formData, 'title'),
    body: formNullable(formData, 'body'),
  }
  await upsertSiteContent('welcome', value)
  await afterMutate()
  redirect('/admin/settings#welcome')
}

export async function updateCategoriesEyebrowAction(formData: FormData) {
  await requireAdmin()
  const value = {
    eyebrow: formNullable(formData, 'eyebrow'),
    title: formNullable(formData, 'title'),
  }
  await upsertSiteContent('categories_eyebrow', value)
  await afterMutate()
  redirect('/admin/settings#categories-eyebrow')
}

export async function updateVideoAction(formData: FormData) {
  await requireAdmin()
  const value = {
    eyebrow: formNullable(formData, 'eyebrow'),
    title: formNullable(formData, 'title'),
    body: formNullable(formData, 'body'),
    embedUrl: formNullable(formData, 'embedUrl'),
  }
  await upsertSiteContent('video', value)
  await afterMutate()
  redirect('/admin/settings#video')
}

export async function updateOrphanageAction(formData: FormData) {
  await requireAdmin()
  const value = {
    eyebrow: formNullable(formData, 'eyebrow'),
    supportTitle: formNullable(formData, 'supportTitle'),
    donationTitle: formNullable(formData, 'donationTitle'),
    donationBody: formNullable(formData, 'donationBody'),
  }
  await upsertSiteContent('orphanage', value)
  await afterMutate()
  redirect('/admin/settings#orphanage')
}

export async function updateAboutAction(formData: FormData) {
  await requireAdmin()
  const img = await uploadFile(formData, 'imageFile', 'images', 'site')

  const value = {
    eyebrow: formNullable(formData, 'eyebrow'),
    heading: formNullable(formData, 'heading'),
    image: img?.url ?? formNullable(formData, 'image'),
    paragraphs: linesToArray(formStr(formData, 'paragraphs')),
    features: linesToArray(formStr(formData, 'features')).map((line) => {
      const [title, desc] = line.split('||').map((part) => part?.trim())
      return { title: title ?? '', desc: desc ?? '' }
    }),
    stats: linesToArray(formStr(formData, 'stats')).map((line) => {
      const [valueStr, suffix, label] = line.split('||').map((part) => part?.trim())
      return { value: valueStr ?? '', suffix: suffix ?? '', label: label ?? '' }
    }),
  }
  await upsertSiteContent('about', value)
  await afterMutate()
  redirect('/admin/settings#about')
}

export async function updateContactAction(formData: FormData) {
  await requireAdmin()
  const value = {
    heading: formNullable(formData, 'heading'),
    subtitle: formNullable(formData, 'subtitle'),
    mapEmbed: formNullable(formData, 'mapEmbed'),
    formspreeAction: formNullable(formData, 'formspreeAction'),
    channels: linesToArray(formStr(formData, 'channels')).map((line) => {
      const [label, valueStr, href] = line.split('||').map((part) => part?.trim())
      return { label: label ?? '', value: valueStr ?? '', href: href ?? null }
    }),
  }
  await upsertSiteContent('contact', value)
  await afterMutate()
  redirect('/admin/settings#contact')
}
