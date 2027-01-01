export default function Footer() {
  return (
    <footer className="mt-12 bg-ink px-4 py-12 text-center text-cream">
      <p className="font-serif text-2xl font-extrabold italic">Foodies</p>
      <p className="mt-2 text-sm text-cream/70">Travel hungry. Eat curiously.</p>
      <p className="mt-6 text-xs text-cream/50">© {new Date().getFullYear()} Foodies</p>
    </footer>
  )
}