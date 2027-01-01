import Link from 'next/link'

const links = [
  { href: '/posts', label: 'Stories' },
  { href: '/categories', label: 'Categories' },
  { href: '/authors', label: 'Writers' },
]

export default function Header() {
  return (
    <header className="border-b border-ink/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-5 sm:flex-row sm:justify-between sm:px-6">
        <Link href="/" className="font-serif text-3xl font-extrabold italic text-paprika">Foodies</Link>
        <nav aria-label="Main" className="flex gap-6 text-sm font-semibold uppercase tracking-wider">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-paprika">{link.label}</Link>
          ))}
        </nav>
      </div>
    </header>
  )
}