import Link from 'next/link'
import { getMetafieldValue, imageUrl } from '@/lib/cosmic'
import type { Category } from '@/types'

export default function CategoryCard({ category }: { category: Category }) {
  const cover = imageUrl(category.metadata?.cover_image, 800, 600)

  return (
    <Link href={`/categories/${category.slug}`} className="group relative flex aspect-[4/3] items-end overflow-hidden rounded-2xl bg-olive">
      {cover && <img src={cover} alt={category.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
      <div className="relative p-5 text-white">
        <h3 className="font-serif text-2xl font-extrabold">{category.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-white/80">{getMetafieldValue(category.metadata?.description)}</p>
      </div>
    </Link>
  )
}