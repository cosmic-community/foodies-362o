// app/categories/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PostGrid from '@/components/PostGrid'
import { getCategory, getMetafieldValue, getPostsByCategory, imageUrl } from '@/lib/cosmic'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategory(slug)
  if (!category) return { title: 'Category not found' }
  return {
    title: category.title,
    description: getMetafieldValue(category.metadata?.description),
    other: { 'cosmic-context': JSON.stringify({ object_id: category.id, object_type: 'categories' }) },
  }
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params
  const category = await getCategory(slug)
  if (!category) notFound()

  const posts = await getPostsByCategory(category.id)
  const cover = imageUrl(category.metadata?.cover_image, 2400, 900)

  return (
    <div>
      <header className="relative flex min-h-[18rem] items-end bg-ink sm:min-h-[24rem]">
        {cover && <img src={cover} alt={category.title} className="absolute inset-0 h-full w-full object-cover" />}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-10 text-white sm:px-6">
          <h1 className="font-serif text-4xl font-extrabold sm:text-6xl">{category.title}</h1>
          <p className="mt-3 max-w-2xl text-lg text-white/90">{getMetafieldValue(category.metadata?.description)}</p>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <PostGrid posts={posts} />
      </div>
    </div>
  )
}