'use client'

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="px-4 py-24 text-center">
      <h1 className="font-serif text-3xl font-extrabold">Something boiled over</h1>
      <button onClick={reset} className="mt-6 rounded-full bg-paprika px-6 py-2 font-semibold text-white">Try again</button>
    </div>
  )
}