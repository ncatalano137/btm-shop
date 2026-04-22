'use client'

import Link from 'next/link'
import Image from 'next/image'
import { type ShopifyProduct, formatPrice } from '@/lib/shopify'
import { motion } from 'framer-motion'

export default function ProductCard({ product, index = 0 }: { product: ShopifyProduct; index?: number }) {
  const images = product.images.edges.map((e) => e.node)
  const primary = images[0]
  const secondary = images[1]
  const price = formatPrice(
    product.priceRange.minVariantPrice.amount,
    product.priceRange.minVariantPrice.currencyCode
  )

  return (
    <Link href={`/shop/${product.handle}`} className="group block">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
      >
        {/* Image */}
        <div className="relative aspect-[3/4] bg-[#111] overflow-hidden">
          {primary ? (
            <>
              <Image
                src={primary.url}
                alt={primary.altText ?? product.title}
                fill
                className="object-cover transition-opacity duration-500 group-hover:opacity-0"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              {secondary && (
                <Image
                  src={secondary.url}
                  alt={secondary.altText ?? product.title}
                  fill
                  className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
              )}
            </>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-4xl text-btm-muted/30 tracking-widest">BTM</span>
            </div>
          )}

          {!product.availableForSale && (
            <div className="absolute inset-0 bg-btm-black/60 flex items-center justify-center">
              <span className="text-xs tracking-[0.3em] uppercase text-btm-muted border border-btm-muted/30 px-4 py-1.5">
                Sold Out
              </span>
            </div>
          )}

          <div className="absolute inset-0 bg-btm-black/0 group-hover:bg-btm-black/10 transition-colors duration-300" />
        </div>

        {/* Info */}
        <div className="pt-3 space-y-0.5">
          <p className="text-btm-cream text-sm tracking-wide">{product.title}</p>
          <p className="text-btm-gold text-sm">{price}</p>
        </div>
      </motion.div>
    </Link>
  )
}
