'use client'

import { motion } from 'framer-motion'

const ITEMS = [
  'BIGGER THAN ME',
  'HEART',
  'FAITH',
  'HUMILITY',
  'GOD DID',
  '#KEEPPUSHIN',
  'BTM',
  'BUILT WITH PURPOSE',
]

const ticker = [...ITEMS, ...ITEMS]

export default function MarqueeTicker() {
  return (
    <div className="relative overflow-hidden border-y border-white/5 py-3 bg-btm-black">
      <motion.div
        className="flex gap-0 whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          duration: 22,
          ease: 'linear',
          repeat: Infinity,
        }}
      >
        {ticker.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-6 px-6 font-display text-sm tracking-[0.25em] text-btm-muted"
          >
            {item}
            <span className="text-btm-gold text-xs">·</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
