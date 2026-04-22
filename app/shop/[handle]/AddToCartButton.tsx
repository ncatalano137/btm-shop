'use client'

import { useState } from 'react'
import { useCart } from '@/context/CartContext'
import { type ShopifyVariant } from '@/lib/shopify'

export default function AddToCartButton({
  variants,
  available,
}: {
  variants: ShopifyVariant[]
  available: boolean
}) {
  const { addItem } = useCart()
  const [selectedId, setSelectedId] = useState<string>(variants[0]?.id ?? '')
  const [loading, setLoading] = useState(false)

  const selectedVariant = variants.find((v) => v.id === selectedId)
  const isAvailable = available && (selectedVariant?.availableForSale ?? false)

  const showSizes = variants.length > 1 || variants[0]?.title !== 'Default Title'

  async function handleAdd() {
    if (!selectedId || !isAvailable) return
    setLoading(true)
    try {
      await addItem(selectedId)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      {showSizes && (
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-btm-muted mb-3">
            Size
          </p>
          <div className="flex flex-wrap gap-2">
            {variants.map((v) => (
              <button
                key={v.id}
                onClick={() => setSelectedId(v.id)}
                disabled={!v.availableForSale}
                className={`
                  px-4 py-2 text-xs tracking-widest uppercase border transition-colors
                  ${selectedId === v.id
                    ? 'border-btm-gold bg-btm-gold/10 text-btm-gold'
                    : 'border-white/10 text-btm-muted hover:border-btm-cream/30 hover:text-btm-cream'
                  }
                  ${!v.availableForSale ? 'opacity-30 cursor-not-allowed line-through' : ''}
                `}
              >
                {v.title}
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={handleAdd}
        disabled={!isAvailable || loading}
        className={`
          w-full py-4 font-display text-lg tracking-widest transition-all
          ${isAvailable
            ? 'bg-btm-gold text-btm-black hover:bg-btm-gold/90'
            : 'bg-white/5 text-btm-muted cursor-not-allowed'
          }
          ${loading ? 'opacity-70' : ''}
        `}
      >
        {loading ? 'ADDING...' : isAvailable ? 'ADD TO BAG' : 'SOLD OUT'}
      </button>
    </div>
  )
}
