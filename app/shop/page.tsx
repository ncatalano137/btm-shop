import { getAllProducts, type ShopifyProduct } from '@/lib/shopify'
import ProductCard from '@/components/ProductCard'

export const metadata = {
  title: 'Shop — BTM',
  description: 'Browse all BTM drops.',
}

export default async function ShopPage() {
  let products: ShopifyProduct[] = []
  try {
    products = await getAllProducts()
  } catch {
    // Shopify not yet configured
  }

  return (
    <div className="pt-28 pb-20 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h1 className="font-display text-6xl md:text-8xl tracking-widest text-btm-cream">
            SHOP
          </h1>
          <div className="w-16 h-px bg-btm-gold mt-4" />
        </div>

        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center gap-4">
            <p className="font-display text-4xl tracking-widest text-btm-muted">
              NEW DROP COMING
            </p>
            <p className="text-btm-muted text-sm tracking-wider">
              Check back soon — something&apos;s in the works.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10">
            {products.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
