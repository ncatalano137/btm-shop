import { getAllProducts, type ShopifyProduct } from '@/lib/shopify'
import Image from 'next/image'
import Link from 'next/link'
import { formatPrice } from '@/lib/shopify'

export const metadata = {
  title: 'Drops — BTM',
  description: 'All BTM drops, past and present.',
}

export default async function DropsPage() {
  let products: ShopifyProduct[] = []
  try {
    products = await getAllProducts()
  } catch {
    // Shopify not yet configured
  }

  const available = products.filter((p) => p.availableForSale)
  const soldOut = products.filter((p) => !p.availableForSale)

  return (
    <div className="pt-28 pb-20 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-16">
          <p className="text-xs tracking-[0.4em] uppercase text-btm-gold mb-4">
            Every Drop
          </p>
          <h1 className="font-display text-6xl md:text-8xl tracking-widest text-btm-cream">
            DROPS
          </h1>
          <div className="w-16 h-px bg-btm-gold mt-4" />
        </div>

        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center gap-4">
            <p className="font-display text-4xl tracking-widest text-btm-muted">
              STAY TUNED
            </p>
            <p className="text-btm-muted text-sm tracking-wider">
              The next drop is in the works. Follow{' '}
              <a
                href="https://www.instagram.com/btm.____"
                target="_blank"
                rel="noopener noreferrer"
                className="text-btm-gold hover:underline"
              >
                @btm.____
              </a>{' '}
              for updates.
            </p>
          </div>
        ) : (
          <>
            {/* Available now */}
            {available.length > 0 && (
              <section className="mb-20">
                <div className="flex items-center gap-4 mb-8">
                  <h2 className="font-display text-3xl tracking-widest text-btm-cream">
                    AVAILABLE NOW
                  </h2>
                  <span className="flex h-2 w-2 rounded-full bg-btm-gold animate-pulse" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {available.map((p) => {
                    const img = p.images.edges[0]?.node
                    const price = formatPrice(
                      p.priceRange.minVariantPrice.amount,
                      p.priceRange.minVariantPrice.currencyCode
                    )
                    return (
                      <Link key={p.id} href={`/shop/${p.handle}`} className="group block">
                        <div className="relative aspect-[3/4] bg-[#111] overflow-hidden mb-3">
                          {img ? (
                            <Image
                              src={img.url}
                              alt={img.altText ?? p.title}
                              fill
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                              sizes="(max-width: 768px) 100vw, 33vw"
                            />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="font-display text-4xl text-btm-muted/20 tracking-widest">BTM</span>
                            </div>
                          )}
                        </div>
                        <p className="text-btm-cream text-sm tracking-wide">{p.title}</p>
                        <p className="text-btm-gold text-sm mt-0.5">{price}</p>
                      </Link>
                    )
                  })}
                </div>
              </section>
            )}

            {/* Sold out archive */}
            {soldOut.length > 0 && (
              <section className="border-t border-white/5 pt-16">
                <h2 className="font-display text-3xl tracking-widest text-btm-muted mb-8">
                  SOLD OUT
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {soldOut.map((p) => {
                    const img = p.images.edges[0]?.node
                    return (
                      <div key={p.id} className="opacity-50">
                        <div className="relative aspect-[3/4] bg-[#111] overflow-hidden mb-2">
                          {img && (
                            <Image
                              src={img.url}
                              alt={img.altText ?? p.title}
                              fill
                              className="object-cover grayscale"
                              sizes="(max-width: 768px) 50vw, 25vw"
                            />
                          )}
                          <div className="absolute inset-0 flex items-end p-3">
                            <span className="text-[10px] tracking-[0.2em] uppercase text-btm-muted border border-btm-muted/40 px-2 py-0.5">
                              Sold Out
                            </span>
                          </div>
                        </div>
                        <p className="text-btm-muted text-xs tracking-wide">{p.title}</p>
                      </div>
                    )
                  })}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  )
}
