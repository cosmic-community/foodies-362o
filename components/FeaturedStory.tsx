import Link from 'next/link'
import { getMetafieldValue, imageUrl } from '@/lib/cosmic'
import type { Post } from '@/types'

export default function FeaturedStory({ post }: { post: Post }) {
  const image = imageUrl(post.metadata?.featured_image, 2400, 1400)

  return (
    <Link href={`/posts/${post.slug}`} className="group relative flex min-h-[28rem] items-end overflow-hidden rounded-3xl bg-ink sm:min-h-[34rem]">
      {image && <img src={image} alt={post.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
      <div className="relative max-w-3xl p-6 text-white sm:p-12">
        <span className="rounded-full bg-paprika px-3 py-1 text-xs font-bold uppercase tracking-widest">Featured story</span>
        <h1 className="mt-4 font-serif text-3xl font-extrabold leading-tight sm:text-5xl">{post.title}</h1>
        <p className="mt-3 text-base text-white/85 sm:text-lg">{getMetafieldValue(post.metadata?.excerpt)}</p>
        {post.metadata?.author && <p className="mt-4 text-sm font-semibold text-saffron">By {post.metadata.author.title}</p>}
      </div>
    </Link>
  )
}