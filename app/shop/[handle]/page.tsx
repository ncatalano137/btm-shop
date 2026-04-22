import { getProductByHandle, getAllProducts, formatPrice, type ShopifyProduct } from '@/lib/shopify'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import AddToCartButton from './AddToCartButton'
import ImageGallery from './ImageGallery'
import ProductCard from '@/components/ProductCard'
import FadeIn from '@/components/FadeIn'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>
}) {
  const { handle } = await params
  try {
    const product = await getProductByHandle(handle)
    if (!product) return {}
    return {
      title: `${product.title} — BTM`,
      description: product.description,
    }
  } catch {
    return {}
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>
}) {
  const { handle } = await params

  let product
  try {
    product = await getProductByHandle(handle)
  } catch {
    notFound()
  }

  if (!product) notFound()

  const images = product.images.edges.map((e) => e.node)
  const variants = product.variants.edges.map((e) => e.node)
  const price = formatPrice(
    product.priceRange.minVariantPrice.amount,
    product.priceRange.minVariantPrice.currencyCode
  )

  // Related: grab all products, exclude current, take up to 4
  let related: ShopifyProduct[] = []
  try {
    const all = await getAllProducts()
    related = all.filter((p) => p.handle !== handle).slice(0, 4)
  } catch {
    related = []
  }

  return (
    <div className="pt-24 pb-20">
      <div className="px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
            {/* Images */}
            <ImageGallery images={images} title={product.title} />

            {/* Details */}
            <div className="flex flex-col justify-center space-y-6">
              <div>
                <p className="text-xs tracking-[0.3em] uppercase text-btm-gold mb-2">BTM</p>
                <h1 className="font-display text-4xl md:text-5xl tracking-widest text-btm-cream leading-tight">
                  {product.title.toUpperCase()}
                </h1>
              </div>

              <p className="text-btm-gold text-2xl">{price}</p>

              {product.description && (
                <p className="text-btm-muted text-sm leading-relaxed">
                  {product.description}
                </p>
              )}

              <AddToCartButton variants={variants} available={product.availableForSale} />

              <div className="border-t border-white/5 pt-6 space-y-2">
                <p className="text-xs tracking-[0.2em] uppercase text-btm-muted">
                  Free shipping on orders over $75
                </p>
                <p className="text-xs tracking-[0.2em] uppercase text-btm-muted">
                  Secure checkout via Shopify
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── You May Also Like ─────────────────────────────── */}
      {related.length > 0 && (
        <section className="mt-20 px-6 md:px-10 border-t border-white/5 pt-16">
          <div className="max-w-6xl mx-auto">
            <FadeIn className="flex items-baseline justify-between mb-10">
              <h2 className="font-display text-3xl tracking-widest text-btm-cream">
                YOU MAY ALSO LIKE
              </h2>
              <Link
                href="/shop"
                className="text-xs tracking-[0.2em] uppercase text-btm-gold hover:text-btm-gold/70 transition-colors"
              >
                View All →
              </Link>
            </FadeIn>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
