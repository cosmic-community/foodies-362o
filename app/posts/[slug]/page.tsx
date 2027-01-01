// app/posts/[slug]/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { marked } from 'marked'
import AuthorCard from '@/components/AuthorCard'
import { formatDate, getMetafieldValue, getPost, getTags, imageUrl } from '@/lib/cosmic'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return { title: 'Story not found' }
  return {
    title: post.title,
    description: getMetafieldValue(post.metadata?.excerpt),
    other: { 'cosmic-context': JSON.stringify({ object_id: post.id, object_type: 'posts' }) },
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const { category, author, featured_image } = post.metadata ?? {}
  const image = imageUrl(featured_image, 2400, 1200)
  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const html = marked.parse(getMetafieldValue(post.metadata?.content), { async: false }) as string
  const tags = getTags(post.metadata?.tags)

  return (
    <article className="pb-16">
      <header className="mx-auto max-w-3xl px-4 pb-8 pt-12 text-center">
        {category && (
          <Link href={`/categories/${category.slug}`} className="text-xs font-bold uppercase tracking-widest text-paprika">
            {category.title}
          </Link>
        )}
        <h1 className="mt-4 font-serif text-4xl font-extrabold leading-tight sm:text-5xl">{post.title}</h1>
        {excerpt && <p className="mt-4 text-lg text-ink/70">{excerpt}</p>}
        <p className="mt-4 text-sm text-ink/60">
          {author && (
            <>
              By <Link href={`/authors/${author.slug}`} className="font-semibold text-ink hover:text-paprika">{author.title}</Link> ·{' '}
            </>
          )}
          {formatDate(post)}
        </p>
      </header>

      {image && (
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <img src={image} alt={post.title} width="1200" height="600" className="aspect-[4/3] w-full rounded-3xl object-cover sm:aspect-[2/1]" />
        </div>
      )}

      <div className="mx-auto max-w-3xl px-4 pt-10">
        <div className="prose prose-lg max-w-none prose-headings:font-serif prose-a:text-paprika prose-img:rounded-2xl" dangerouslySetInnerHTML={{ __html: html }} />

        {tags.length > 0 && (
          <ul className="mt-10 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li key={tag} className="rounded-full bg-saffron/20 px-4 py-1 text-sm font-medium">#{tag}</li>
            ))}
          </ul>
        )}

        {author && (
          <div className="mt-12">
            <AuthorCard author={author} />
          </div>
        )}
      </div>
    </article>
  )
}