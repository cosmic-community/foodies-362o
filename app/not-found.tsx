import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="px-4 py-24 text-center">
      <h1 className="font-serif text-4xl font-extrabold">This dish is off the menu</h1>
      <Link href="/" className="mt-6 inline-block font-semibold text-paprika hover:underline">Back to home</Link>
    </div>
  )
}