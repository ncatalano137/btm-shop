'use client'

import { useCart } from '@/context/CartContext'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Trash2 } from 'lucide-react'
import Image from 'next/image'
import { formatPrice } from '@/lib/shopify'

export default function CartDrawer() {
  const { cart, isOpen, closeCart, removeItem } = useCart()

  const lines = cart?.lines.edges.map((e) => e.node) ?? []
  const total = cart?.cost.totalAmount

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60"
            onClick={closeCart}
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.32, 0, 0.67, 0] }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md flex flex-col bg-[#111] border-l border-white/5"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
              <span className="font-display text-2xl tracking-widest text-btm-cream">
                YOUR BAG
              </span>
              <button onClick={closeCart} className="text-btm-muted hover:text-btm-cream transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
              {lines.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
                  <p className="text-btm-muted text-sm tracking-wider uppercase">Your bag is empty</p>
                  <button
                    onClick={closeCart}
                    className="text-xs tracking-[0.2em] uppercase text-btm-gold border border-btm-gold/30 px-6 py-2 hover:bg-btm-gold/10 transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                lines.map((line) => {
                  const img = line.merchandise.product.images.edges[0]?.node
                  return (
                    <div key={line.id} className="flex gap-4">
                      {img && (
                        <div className="relative w-20 h-24 flex-shrink-0 bg-[#1a1a1a]">
                          <Image
                            src={img.url}
                            alt={img.altText ?? line.merchandise.product.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-btm-cream text-sm font-medium truncate">
                          {line.merchandise.product.title}
                        </p>
                        <p className="text-btm-muted text-xs mt-0.5">{line.merchandise.title}</p>
                        <p className="text-btm-gold text-sm mt-1">
                          {formatPrice(
                            line.merchandise.price.amount,
                            line.merchandise.price.currencyCode
                          )}
                        </p>
                        <p className="text-btm-muted text-xs mt-1">Qty: {line.quantity}</p>
                      </div>
                      <button
                        onClick={() => removeItem(line.id)}
                        className="text-btm-muted hover:text-red-400 transition-colors self-start mt-0.5"
                        aria-label="Remove item"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  )
                })
              )}
            </div>

            {/* Footer */}
            {lines.length > 0 && total && (
              <div className="px-6 py-5 border-t border-white/5 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-btm-muted text-xs tracking-widest uppercase">Total</span>
                  <span className="text-btm-cream font-medium">
                    {formatPrice(total.amount, total.currencyCode)}
                  </span>
                </div>
                <a
                  href={cart?.checkoutUrl}
                  className="block w-full text-center bg-btm-gold text-btm-black font-display text-lg tracking-widest py-3 hover:bg-btm-gold/90 transition-colors"
                >
                  CHECKOUT
                </a>
                <p className="text-btm-muted text-xs text-center">
                  Shipping calculated at checkout
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
