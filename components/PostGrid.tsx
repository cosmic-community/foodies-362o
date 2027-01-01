import PostCard from '@/components/PostCard'
import type { Post } from '@/types'

export default function PostGrid({ posts }: { posts: Post[] }) {
  if (!posts || posts.length === 0) {
    return <p className="py-12 text-center text-gray-500">No stories yet. Check back soon.</p>
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  )
}