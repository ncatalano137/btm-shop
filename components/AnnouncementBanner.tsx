'use client'

import { useState } from 'react'
import { X } from 'lucide-react'

export default function AnnouncementBanner() {
  const [dismissed, setDismissed] = useState(false)
  if (dismissed) return null

  return (
    <div className="relative z-50 bg-btm-gold text-btm-black flex items-center justify-center px-10 py-2 text-center">
      <p className="font-display tracking-[0.2em] text-sm">
        FREE SHIPPING ON ORDERS OVER $75 &nbsp;·&nbsp; USE CODE{' '}
        <span className="underline underline-offset-2">GODDID</span>
      </p>
      <button
        onClick={() => setDismissed(true)}
        className="absolute right-4 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100 transition-opacity"
        aria-label="Dismiss"
      >
        <X size={14} />
      </button>
    </div>
  )
}
