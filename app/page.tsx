import Link from 'next/link'
import { getAllProducts } from '@/lib/shopify'
import ProductCard from '@/components/ProductCard'
import HeroText from '@/components/HeroText'
import MarqueeTicker from '@/components/MarqueeTicker'
import FadeIn from '@/components/FadeIn'
import NewsletterSignup from '@/components/NewsletterSignup'

async function getFeaturedProducts() {
  try {
    const products = await getAllProducts()
    return products.slice(0, 3)
  } catch {
    return []
  }
}

export default async function HomePage() {
  const featured = await getFeaturedProducts()

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-btm-black isolate">
        <HeroText />

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-btm-muted/40">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-btm-muted/30" />
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        </div>
      </section>

      {/* ── Marquee ticker ────────────────────────────────── */}
      <MarqueeTicker />

      {/* ── Featured Products ─────────────────────────────── */}
      {featured.length > 0 && (
        <section className="px-6 py-20 md:px-10">
          <div className="max-w-6xl mx-auto">
            <FadeIn className="flex items-baseline justify-between mb-10">
              <h2 className="font-display text-4xl tracking-widest text-btm-cream">
                THE DROP
              </h2>
              <Link
                href="/shop"
                className="text-xs tracking-[0.2em] uppercase text-btm-gold hover:text-btm-gold/70 transition-colors"
              >
                View All →
              </Link>
            </FadeIn>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {featured.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Manifesto ─────────────────────────────────────── */}
      <section className="px-6 py-24 md:px-10 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <FadeIn>
            <p className="text-xs tracking-[0.4em] uppercase text-btm-gold">
              The Mission
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <blockquote
              className="font-display leading-tight text-btm-cream"
              style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
            >
              &ldquo;WE DIDN&apos;T CREATE BTM TO BE A TREND.
              <br />
              WE CREATED IT WITH PURPOSE.&rdquo;
            </blockquote>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-btm-muted max-w-lg mx-auto text-sm leading-relaxed">
              Every piece stands for heart, faith, and humility over ego.
              BTM was built for those who carry more than just their name.
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <Link
              href="/about"
              className="inline-block text-xs tracking-[0.3em] uppercase text-btm-gold border-b border-btm-gold/40 pb-0.5 hover:border-btm-gold transition-colors"
            >
              Read Our Story
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ── Second ticker (reversed) ──────────────────────── */}
      <MarqueeTicker />

      {/* ── Newsletter ───────────────────────────────────── */}
      <NewsletterSignup />

      {/* ── Instagram CTA ─────────────────────────────────── */}
      <section className="px-6 py-16 md:px-10 border-t border-white/5">
        <FadeIn className="max-w-6xl mx-auto text-center">
          <p className="text-btm-muted text-xs tracking-[0.3em] uppercase mb-3">
            Follow the movement
          </p>
          <a
            href="https://www.instagram.com/btm.____"
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-3xl md:text-5xl tracking-widest text-btm-cream hover:text-btm-gold transition-colors duration-300"
          >
            @BTM.____
          </a>
        </FadeIn>
      </section>
    </>
  )
}
