/* ============================================================================
   HARRYAN RAMS :: Data access layer
   ----------------------------------------------------------------------------
   A single, typed API used by the whole app.

   - If Supabase is configured (VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY),
     every call talks to PostgreSQL / Storage with Row Level Security.
   - Otherwise it transparently falls back to a local, browser-persisted store
     seeded from `src/data/seed.ts`, so the site is fully usable immediately.

   Both paths expose identical behaviour, so pages never need to know which
   backend is active.
   ========================================================================== */

import { isSupabaseConfigured, supabase, STORAGE_BUCKET, LOCAL_DB_KEY } from './supabase'
import {
  seedAchievements,
  seedChapters,
  seedGallery,
  seedLoveStories,
  seedLoveStoryEvents,
  seedMedia,
  seedMemories,
  seedPosts,
  seedProfile,
  seedProjects,
  seedSocialLinks,
} from '@/data/seed'
import type { RowOf, TableName } from './types'
import { uid } from './utils'

export const isLocalMode = !isSupabaseConfigured

/* ------------------------------ local storage ----------------------------- */

type LocalDb = Record<string, any[]>

const defaultLocalDb = (): LocalDb => ({
  site_profile: [{ ...seedProfile }],
  story_chapters: structuredClone(seedChapters),
  projects: structuredClone(seedProjects),
  media_items: structuredClone(seedMedia),
  gallery_images: structuredClone(seedGallery),
  achievements: structuredClone(seedAchievements),
  blog_posts: structuredClone(seedPosts),
  contact_messages: [],
  memories: structuredClone(seedMemories),
  love_stories: structuredClone(seedLoveStories),
  love_story_events: structuredClone(seedLoveStoryEvents),
  love_story_memories: [],
  social_links: structuredClone(seedSocialLinks),
})

function readLocal(): LocalDb {
  try {
    const raw = localStorage.getItem(LOCAL_DB_KEY)
    if (!raw) {
      const fresh = defaultLocalDb()
      writeLocal(fresh)
      return fresh
    }
    // Merge with defaults so newly added tables/fields never break old data.
    return { ...defaultLocalDb(), ...(JSON.parse(raw) as LocalDb) }
  } catch {
    return defaultLocalDb()
  }
}

function writeLocal(db: LocalDb) {
  try {
    localStorage.setItem(LOCAL_DB_KEY, JSON.stringify(db))
  } catch (error) {
    console.warn('[local-db] Could not persist to localStorage (quota?).', error)
  }
}

export function resetLocalDb() {
  writeLocal(defaultLocalDb())
}

export function exportLocalDb(): string {
  return JSON.stringify(readLocal(), null, 2)
}

/* -------------------------------- ordering -------------------------------- */

function sortRows<T extends Record<string, any>>(rows: T[], orderBy = 'order_index'): T[] {
  return [...rows].sort((a, b) => {
    const av = a[orderBy]
    const bv = b[orderBy]
    if (av == null) return 1
    if (bv == null) return -1
    if (typeof av === 'number' && typeof bv === 'number') return av - bv
    return String(av).localeCompare(String(bv))
  })
}

/* --------------------------------- reads ---------------------------------- */

export interface ListOptions {
  orderBy?: string
  ascending?: boolean
  eq?: Record<string, unknown>
  limit?: number
}

/**
 * The natural sort column for each table. Tables with no such column (e.g.
 * `site_profile`, which holds a single row) are left unordered — so we never
 * ask Postgres to order by a column that does not exist.
 */
const DEFAULT_ORDER: Partial<Record<TableName, string>> = {
  story_chapters: 'order_index',
  projects: 'order_index',
  media_items: 'order_index',
  gallery_images: 'order_index',
  achievements: 'order_index',
  memories: 'order_index',
  love_stories: 'order_index',
  love_story_events: 'order_index',
  social_links: 'order_index',
  blog_posts: 'published_at',
  contact_messages: 'created_at',
  love_story_memories: 'created_at',
}

export async function listRows<T extends TableName>(
  table: T,
  options: ListOptions = {},
): Promise<RowOf<T>[]> {
  const { ascending = true, eq, limit } = options
  const orderBy = options.orderBy ?? DEFAULT_ORDER[table]

  if (isSupabaseConfigured && supabase) {
    let query = supabase.from(table).select('*')
    if (eq) {
      for (const [key, value] of Object.entries(eq)) query = query.eq(key, value)
    }
    if (orderBy) query = query.order(orderBy, { ascending })
    if (limit) query = query.limit(limit)
    const { data, error } = await query
    if (error) throw new Error(`[${table}] ${error.message}`)
    return (data ?? []) as RowOf<T>[]
  }

  // Local fallback
  const db = readLocal()
  let rows = (db[table] ?? []) as RowOf<T>[]
  if (eq) {
    rows = rows.filter((row) =>
      Object.entries(eq).every(([key, value]) => (row as any)[key] === value),
    )
  }
  if (orderBy) rows = sortRows(rows as any[], orderBy) as RowOf<T>[]
  if (!ascending) rows = rows.reverse()
  if (limit) rows = rows.slice(0, limit)
  return rows
}

export async function getRow<T extends TableName>(table: T, id: string): Promise<RowOf<T> | null> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from(table).select('*').eq('id', id).maybeSingle()
    if (error) throw new Error(`[${table}] ${error.message}`)
    return (data as RowOf<T>) ?? null
  }
  const db = readLocal()
  return ((db[table] ?? []).find((row: any) => row.id === id) as RowOf<T>) ?? null
}

/* -------------------------------- mutations ------------------------------- */

export async function insertRow<T extends TableName>(
  table: T,
  payload: Partial<RowOf<T>>,
  options: { returning?: boolean } = {},
): Promise<RowOf<T>> {
  const withId = { ...payload, id: payload.id ?? uid(table) } as RowOf<T>

  if (isSupabaseConfigured && supabase) {
    // Public inserts (e.g. the contact form) run as the `anon` role, which has an
    // INSERT policy but no SELECT policy. Asking PostgREST to return the inserted
    // row (`.select()`) then fails with "new row violates row-level security policy".
    // Only request the row back when the caller is allowed to read it.
    if (options.returning === false) {
      const { error } = await supabase.from(table).insert(withId as any)
      if (error) throw new Error(`[${table}] ${error.message}`)
      return withId
    }
    const { data, error } = await supabase.from(table).insert(withId as any).select().single()
    if (error) throw new Error(`[${table}] ${error.message}`)
    return data as RowOf<T>
  }

  const db = readLocal()
  const rows = db[table] ?? []
  const inserted = { ...withId, created_at: (withId as any).created_at ?? new Date().toISOString() }
  db[table] = [...rows, inserted]
  writeLocal(db)
  return inserted as RowOf<T>
}

export async function updateRow<T extends TableName>(
  table: T,
  id: string,
  patch: Partial<RowOf<T>>,
): Promise<RowOf<T>> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from(table).update(patch as any).eq('id', id).select().single()
    if (error) throw new Error(`[${table}] ${error.message}`)
    return data as RowOf<T>
  }

  const db = readLocal()
  const rows = db[table] ?? []
  const index = rows.findIndex((row: any) => row.id === id)
  if (index === -1) throw new Error(`[${table}] row ${id} not found`)
  const updated = { ...rows[index], ...patch, updated_at: new Date().toISOString() }
  rows[index] = updated
  db[table] = rows
  writeLocal(db)
  return updated as RowOf<T>
}

export async function deleteRow<T extends TableName>(table: T, id: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from(table).delete().eq('id', id)
    if (error) throw new Error(`[${table}] ${error.message}`)
    return
  }
  const db = readLocal()
  db[table] = (db[table] ?? []).filter((row: any) => row.id !== id)
  writeLocal(db)
}

/* -------------------------------- uploading ------------------------------- */

/**
 * Upload an image file and return a public URL.
 * - Supabase mode: uploads to the `media` bucket.
 * - Local mode: converts to an inline data URL so it previews instantly.
 */
export async function uploadImage(file: File, folder = 'general'): Promise<string> {
  if (isSupabaseConfigured && supabase) {
    const ext = file.name.split('.').pop()?.toLowerCase() ?? 'jpg'
    const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`
    const { error } = await supabase.storage.from(STORAGE_BUCKET).upload(path, file, {
      cacheControl: '3600',
      upsert: false,
    })
    if (error) throw new Error(`Upload failed: ${error.message}`)
    const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path)
    return data.publicUrl
  }

  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error('Could not read the selected file.'))
    reader.readAsDataURL(file)
  })
}

/* ------------------------------ profile helper ---------------------------- */

export async function getProfile() {
  const rows = await listRows('site_profile')
  return rows[0] ?? null
}

export async function saveProfile(patch: Partial<RowOf<'site_profile'>>) {
  const current = await getProfile()
  if (!current) {
    return insertRow('site_profile', { ...seedProfile, ...patch } as any)
  }
  return updateRow('site_profile', current.id, patch)
}
