import type { Metadata } from 'next'
import PostGrid from '@/components/PostGrid'
import { getPosts } from '@/lib/cosmic'

export const metadata: Metadata = { title: 'Stories' }

export default async function PostsPage() {
  const posts = await getPosts()
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="mb-10 font-serif text-4xl font-extrabold sm:text-5xl">All stories</h1>
      <PostGrid posts={posts} />
    </div>
  )
}