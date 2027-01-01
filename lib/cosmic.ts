import { cache } from 'react'
import { unstable_cache } from 'next/cache'
import { createBucketClient } from '@cosmicjs/sdk'
import { getCosmic, getPreviewToken } from '@/lib/cosmic-preview'
import type { Author, Category, CosmicImage, Post } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
})

const PROPS = ['id', 'slug', 'title', 'type', 'created_at', 'published_at', 'modified_at', 'metadata']

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && 'value' in field) return String((field as { value: unknown }).value)
  if (typeof field === 'object' && 'key' in field) return String((field as { key: unknown }).key)
  return ''
}

export function getTags(field: unknown): string[] {
  const list = Array.isArray(field) ? field.map(getMetafieldValue) : getMetafieldValue(field).split(',')
  return list.map((tag) => tag.trim()).filter(Boolean)
}

export function imageUrl(image: CosmicImage | undefined, width: number, height: number): string | undefined {
  if (!image?.imgix_url) return undefined
  return `${image.imgix_url}?w=${width}&h=${height}&fit=crop&auto=format,compress`
}

export function getDateValue(item: { published_at?: string | null; modified_at?: string | null; created_at?: string | null }): number {
  const raw = item.published_at || item.modified_at || item.created_at
  const time = raw ? Date.parse(raw) : NaN
  return Number.isNaN(time) ? 0 : time
}

export function formatDate(item: { published_at?: string | null; modified_at?: string | null; created_at?: string | null }): string {
  const time = getDateValue(item)
  if (!time) return ''
  return new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(time)
}

const CACHE_OPTIONS = { revalidate: 60 }

async function queryMany(client: typeof cosmic, query: Record<string, unknown>, previewToken?: string): Promise<unknown[]> {
  try {
    const request = client.objects.find(query).props(PROPS).depth(1)
    const response = previewToken ? await request.status('any') : await request
    return response.objects as unknown[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch content')
  }
}

async function queryOne(client: typeof cosmic, type: string, slug: string, previewToken?: string): Promise<unknown> {
  try {
    const request = client.objects.findOne({ type, slug }).props(PROPS).depth(1)
    const response = previewToken ? await request.status('any') : await request
    return response.object ?? null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch content')
  }
}

const cachedMany = unstable_cache(
  (query: Record<string, unknown>) => queryMany(cosmic, query),
  ['cosmic-find-many'],
  CACHE_OPTIONS,
)

const cachedOne = unstable_cache(
  (type: string, slug: string) => queryOne(cosmic, type, slug),
  ['cosmic-find-one'],
  CACHE_OPTIONS,
)

// Preview requests skip the cache so drafts are always fresh and never shared.
async function findMany<T>(query: Record<string, unknown>): Promise<T[]> {
  const token = await getPreviewToken()
  if (!token) return (await cachedMany(query)) as T[]
  const { cosmic: client } = await getCosmic(token)
  return (await queryMany(client, query, token)) as T[]
}

async function findOne<T>(type: string, slug: string): Promise<T | null> {
  const token = await getPreviewToken()
  if (!token) return (await cachedOne(type, slug)) as T | null
  const { cosmic: client } = await getCosmic(token)
  return (await queryOne(client, type, slug, token)) as T | null
}

const newestFirst = (posts: Post[]) => [...posts].sort((a, b) => getDateValue(b) - getDateValue(a))

export async function getPosts(): Promise<Post[]> {
  return newestFirst(await findMany<Post>({ type: 'posts' }))
}

export async function getPostsByCategory(id: string): Promise<Post[]> {
  return newestFirst(await findMany<Post>({ type: 'posts', 'metadata.category': id }))
}

export async function getPostsByAuthor(id: string): Promise<Post[]> {
  return newestFirst(await findMany<Post>({ type: 'posts', 'metadata.author': id }))
}

export const getCategories = () => findMany<Category>({ type: 'categories' })
export const getAuthors = () => findMany<Author>({ type: 'authors' })
export const getPost = cache((slug: string) => findOne<Post>('posts', slug))
export const getCategory = cache((slug: string) => findOne<Category>('categories', slug))
export const getAuthor = cache((slug: string) => findOne<Author>('authors', slug))