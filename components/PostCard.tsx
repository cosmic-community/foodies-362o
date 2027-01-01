import Link from 'next/link'
import { formatDate, getMetafieldValue, imageUrl } from '@/lib/cosmic'
import type { Post } from '@/types'

export default function PostCard({ post }: { post: Post }) {
  const image = imageUrl(post.metadata?.featured_image, 800, 600)
  const category = post.metadata?.category

  return (
    <article className="group">
      <Link href={`/posts/${post.slug}`} className="block overflow-hidden rounded-2xl bg-saffron/20">
        {image ? (
          <img src={image} alt={post.title} width="400" height="300" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="flex aspect-[4/3] items-center justify-center text-5xl">🍽️</div>
        )}
      </Link>
      {category && (
        <Link href={`/categories/${category.slug}`} className="mt-4 inline-block text-xs font-bold uppercase tracking-widest text-paprika">
          {category.title}
        </Link>
      )}
      <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug">
        <Link href={`/posts/${post.slug}`} className="hover:text-paprika">{post.title}</Link>
      </h3>
      <p className="mt-2 line-clamp-3 text-ink/70">{getMetafieldValue(post.metadata?.excerpt)}</p>
      <p className="mt-3 text-xs text-ink/50">
        {post.metadata?.author ? `${post.metadata.author.title} · ` : ''}
        {formatDate(post)}
      </p>
    </article>
  )
}