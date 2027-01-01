import type { Metadata } from 'next'
import AuthorCard from '@/components/AuthorCard'
import { getAuthors } from '@/lib/cosmic'

export const metadata: Metadata = { title: 'Writers' }

export default async function AuthorsPage() {
  const authors = await getAuthors()
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="mb-10 font-serif text-4xl font-extrabold sm:text-5xl">Our writers</h1>
      {authors.length === 0 && <p className="text-ink/60">No writers yet.</p>}
      <div className="grid gap-6">
        {authors.map((author) => (
          <AuthorCard key={author.id} author={author} />
        ))}
      </div>
    </div>
  )
}