import { cache } from 'react'
import { createBucketClient } from '@cosmicjs/sdk'
import { getCosmic } from '@/lib/cosmic-preview'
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

async function findMany<T>(query: Record<string, unknown>): Promise<T[]> {
  const { cosmic: client, previewToken } = await getCosmic()
  try {
    const request = client.objects.find(query).props(PROPS).depth(1)
    const response = previewToken ? await request.status('any') : await request
    return response.objects as T[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch content')
  }
}

async function findOne<T>(type: string, slug: string): Promise<T | null> {
  const { cosmic: client, previewToken } = await getCosmic()
  try {
    const request = client.objects.findOne({ type, slug }).props(PROPS).depth(1)
    const response = previewToken ? await request.status('any') : await request
    return (response.object as T) ?? null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch content')
  }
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