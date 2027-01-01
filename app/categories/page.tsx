import type { Metadata } from 'next'
import CategoryCard from '@/components/CategoryCard'
import { getCategories } from '@/lib/cosmic'

export const metadata: Metadata = { title: 'Categories' }

export default async function CategoriesPage() {
  const categories = await getCategories()
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="mb-10 font-serif text-4xl font-extrabold sm:text-5xl">Categories</h1>
      {categories.length === 0 && <p className="text-ink/60">No categories yet.</p>}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </div>
  )
}