import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-10 md:px-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-display text-xl tracking-widest text-btm-cream">BTM</p>
          <p className="text-btm-muted text-xs mt-1 tracking-wider">Bigger Than Me</p>
        </div>

        <nav className="flex gap-6">
          {[
            { href: '/about', label: 'About' },
            { href: '/shop', label: 'Shop' },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-xs tracking-[0.2em] uppercase text-btm-muted hover:text-btm-cream transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="https://www.instagram.com/btm.____"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs tracking-[0.2em] uppercase text-btm-muted hover:text-btm-cream transition-colors"
          >
            Instagram
          </a>
        </nav>

        <p className="text-btm-muted text-xs tracking-wider">
          © {new Date().getFullYear()} BTM. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
