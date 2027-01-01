// app/authors/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PostGrid from '@/components/PostGrid'
import { getAuthor, getMetafieldValue, getPostsByAuthor, imageUrl } from '@/lib/cosmic'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const author = await getAuthor(slug)
  if (!author) return { title: 'Writer not found' }
  return {
    title: author.title,
    description: getMetafieldValue(author.metadata?.bio),
    other: { 'cosmic-context': JSON.stringify({ object_id: author.id, object_type: 'authors' }) },
  }
}

export default async function AuthorPage({ params }: Props) {
  const { slug } = await params
  const author = await getAuthor(slug)
  if (!author) notFound()

  const posts = await getPostsByAuthor(author.id)
  const photo = imageUrl(author.metadata?.photo, 400, 400)
  const homeBase = getMetafieldValue(author.metadata?.home_base)

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <header className="mx-auto mb-14 max-w-2xl text-center">
        {photo && <img src={photo} alt={author.title} width="160" height="160" className="mx-auto h-40 w-40 rounded-full object-cover ring-4 ring-saffron" />}
        <h1 className="mt-6 font-serif text-4xl font-extrabold">{author.title}</h1>
        {homeBase && <p className="mt-2 text-sm font-semibold text-olive">📍 {homeBase}</p>}
        <div className="mt-4 whitespace-pre-line text-lg text-ink/75">{getMetafieldValue(author.metadata?.bio)}</div>
      </header>
      <h2 className="mb-8 border-b border-ink/10 pb-3 font-serif text-2xl font-extrabold">Stories by {author.title}</h2>
      <PostGrid posts={posts} />
    </div>
  )
}