import Link from 'next/link'
import { getMetafieldValue, imageUrl } from '@/lib/cosmic'
import type { Author } from '@/types'

export default function AuthorCard({ author }: { author: Author }) {
  const photo = imageUrl(author.metadata?.photo, 240, 240)
  const homeBase = getMetafieldValue(author.metadata?.home_base)

  return (
    <Link href={`/authors/${author.slug}`} className="flex flex-col items-center gap-5 rounded-2xl bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-md sm:flex-row sm:text-left">
      {photo && <img src={photo} alt={author.title} width="96" height="96" className="h-24 w-24 shrink-0 rounded-full object-cover" />}
      <div>
        <h3 className="font-serif text-2xl font-semibold">{author.title}</h3>
        {homeBase && <p className="text-sm font-semibold text-olive">📍 {homeBase}</p>}
        <p className="mt-2 line-clamp-3 text-ink/70">{getMetafieldValue(author.metadata?.bio)}</p>
      </div>
    </Link>
  )
}