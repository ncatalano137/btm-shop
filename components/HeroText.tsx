'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

const wordAnim = (delay: number) => ({
  initial: { y: '105%', opacity: 0 },
  animate: { y: '0%', opacity: 1 },
  transition: { duration: 0.9, delay, ease: EASE },
})

export default function HeroText() {
  return (
    <>
      {/* ── Animated background effect ─────────────────── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Deep gold pulse glow — breathes slowly */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            width: '60vw',
            height: '60vw',
            background:
              'radial-gradient(circle, rgba(212,168,67,0.10) 0%, rgba(212,168,67,0.04) 40%, transparent 70%)',
          }}
          animate={{ scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Faint large "BTM" watermark behind text */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.035 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-btm-cream select-none whitespace-nowrap"
          style={{ fontSize: 'clamp(12rem, 38vw, 42rem)', letterSpacing: '0.05em' }}
        >
          BTM
        </motion.span>

        {/* Thin diagonal gold lines — top left & bottom right */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.04]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line x1="0" y1="35%" x2="100%" y2="65%" stroke="#D4A843" strokeWidth="1" />
          <line x1="0" y1="40%" x2="100%" y2="70%" stroke="#D4A843" strokeWidth="0.5" />
        </svg>
      </div>

      {/* ── Text content ───────────────────────────────── */}
      <div className="relative z-10 text-center px-6 select-none pt-20 pb-10">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.6em' }}
          animate={{ opacity: 1, letterSpacing: '0.4em' }}
          transition={{ duration: 1.2, delay: 0.1 }}
          className="text-xs uppercase text-btm-gold mb-6"
        >
          Bigger Than Me
        </motion.p>

        {/* Main stacked words */}
        <h1
          className="font-display leading-none text-btm-cream"
          style={{ fontSize: 'clamp(3.5rem, 14vw, 13rem)' }}
        >
          {[
            { word: 'BIGGER', color: 'text-btm-cream', delay: 0.25 },
            { word: 'THAN',   color: 'text-btm-cream', delay: 0.42 },
            { word: 'ME.',    color: 'text-btm-gold',  delay: 0.59 },
          ].map(({ word, color, delay }) => (
            <span key={word} className="block overflow-hidden">
              <motion.span className={`block ${color}`} {...wordAnim(delay)}>
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-8 text-sm tracking-[0.3em] uppercase text-btm-muted"
        >
          Heart &nbsp;·&nbsp; Faith &nbsp;·&nbsp; Humility
        </motion.p>

        {/* CTAs — solid bg so nothing bleeds through */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/about"
            className="relative px-10 py-3 border border-btm-cream/20 text-btm-cream font-display text-lg tracking-widest hover:border-btm-cream/50 transition-colors bg-btm-black"
          >
            OUR STORY
          </Link>
          <Link
            href="/shop"
            className="relative px-10 py-3 bg-btm-gold text-btm-black font-display text-lg tracking-widest hover:bg-btm-gold/90 transition-colors"
          >
            SHOP THE DROP
          </Link>
        </motion.div>
      </div>
    </>
  )
}
