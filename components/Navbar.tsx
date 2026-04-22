'use client'

import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { ShoppingBag, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/shop', label: 'Shop' },
]

export default function Navbar() {
  const { cartCount, openCart } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-10">
        <div className="absolute inset-0 bg-gradient-to-b from-btm-black/80 to-transparent backdrop-blur-[2px]" />

        <Link href="/" className="relative z-10 font-display text-2xl tracking-widest text-btm-cream">
          BTM
        </Link>

        <nav className="relative z-10 hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-xs tracking-[0.2em] uppercase text-btm-muted hover:text-btm-cream transition-colors duration-200"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="relative z-10 flex items-center gap-4">
          <button
            onClick={openCart}
            className="relative text-btm-cream hover:text-btm-gold transition-colors duration-200"
            aria-label="Open cart"
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-btm-gold text-[9px] font-bold text-btm-black">
                {cartCount}
              </span>
            )}
          </button>

          <button
            className="md:hidden text-btm-cream"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-btm-black"
          >
            <button
              className="absolute top-5 right-6 text-btm-cream"
              onClick={() => setMenuOpen(false)}
            >
              <X size={24} />
            </button>
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="font-display text-5xl tracking-widest text-btm-cream py-3 hover:text-btm-gold transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
