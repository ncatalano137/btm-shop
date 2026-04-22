'use client'

import { useState } from 'react'
import FadeIn from './FadeIn'

export default function NewsletterSignup() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  return (
    <section className="px-6 py-20 md:px-10 border-t border-white/5">
      <div className="max-w-2xl mx-auto text-center">
        <FadeIn>
          <p className="text-xs tracking-[0.4em] uppercase text-btm-gold mb-3">
            Stay in the loop
          </p>
          <h2 className="font-display text-4xl md:text-5xl tracking-widest text-btm-cream mb-3">
            NEW DROPS FIRST
          </h2>
          <p className="text-btm-muted text-sm mb-8">
            Be the first to know when something drops. No spam, ever.
          </p>

          {submitted ? (
            <p className="font-display text-2xl tracking-widest text-btm-gold">
              YOU&apos;RE IN. GOD DID. 🙏
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 bg-white/5 border border-white/10 px-4 py-3 text-sm text-btm-cream placeholder:text-btm-muted/50 focus:outline-none focus:border-btm-gold/50 transition-colors"
              />
              <button
                type="submit"
                className="bg-btm-gold text-btm-black font-display tracking-widest px-8 py-3 hover:bg-btm-gold/90 transition-colors whitespace-nowrap"
              >
                NOTIFY ME
              </button>
            </form>
          )}
        </FadeIn>
      </div>
    </section>
  )
}
