import Link from 'next/link'
import FeaturedStory from '@/components/FeaturedStory'
import PostGrid from '@/components/PostGrid'
import CategoryCard from '@/components/CategoryCard'
import { getCategories, getPosts } from '@/lib/cosmic'

export default async function HomePage() {
  const [posts, categories] = await Promise.all([getPosts(), getCategories()])
  const [featured, ...rest] = posts

  return (
    <div className="mx-auto max-w-6xl space-y-20 px-4 py-8 sm:px-6 sm:py-12">
      {featured ? (
        <FeaturedStory post={featured} />
      ) : (
        <p className="py-20 text-center font-serif text-2xl">The first story is still simmering.</p>
      )}

      {rest.length > 0 && (
        <section>
          <div className="mb-8 flex items-end justify-between border-b border-ink/10 pb-3">
            <h2 className="font-serif text-3xl font-extrabold">Latest stories</h2>
            <Link href="/posts" className="text-sm font-semibold text-paprika hover:underline">View all →</Link>
          </div>
          <PostGrid posts={rest.slice(0, 6)} />
        </section>
      )}

      {categories.length > 0 && (
        <section>
          <h2 className="mb-8 border-b border-ink/10 pb-3 font-serif text-3xl font-extrabold">Explore by appetite</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}