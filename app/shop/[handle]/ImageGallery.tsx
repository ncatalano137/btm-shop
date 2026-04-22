'use client'

import { useState } from 'react'
import Image from 'next/image'
import { type ShopifyImage } from '@/lib/shopify'

export default function ImageGallery({
  images,
  title,
}: {
  images: ShopifyImage[]
  title: string
}) {
  const [active, setActive] = useState(0)

  if (images.length === 0) {
    return (
      <div className="aspect-[3/4] bg-[#111] flex items-center justify-center">
        <span className="font-display text-6xl text-btm-muted/20 tracking-widest">BTM</span>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <div className="relative aspect-[3/4] bg-[#111] overflow-hidden">
        <Image
          key={active}
          src={images[active].url}
          alt={images[active].altText ?? title}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`relative flex-shrink-0 w-16 h-20 bg-[#111] overflow-hidden border transition-colors ${
                active === i ? 'border-btm-gold' : 'border-transparent hover:border-white/20'
              }`}
            >
              <Image
                src={img.url}
                alt={img.altText ?? `${title} ${i + 1}`}
                fill
                className="object-cover"
                sizes="64px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
