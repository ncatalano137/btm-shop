'use client'

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react'
import {
  createCart,
  addToCart,
  removeFromCart,
  getCart,
  type ShopifyCart,
} from '@/lib/shopify'

const CART_KEY = 'btm_cart_id'

type CartContextType = {
  cart: ShopifyCart | null
  isOpen: boolean
  cartCount: number
  openCart: () => void
  closeCart: () => void
  addItem: (variantId: string) => Promise<void>
  removeItem: (lineId: string) => Promise<void>
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<ShopifyCart | null>(null)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const storedId = localStorage.getItem(CART_KEY)
    if (!storedId) return
    getCart(storedId)
      .then((c) => {
        if (c) setCart(c)
        else localStorage.removeItem(CART_KEY)
      })
      .catch(() => localStorage.removeItem(CART_KEY))
  }, [])

  const addItem = useCallback(async (variantId: string) => {
    const storedId = localStorage.getItem(CART_KEY)
    let updated: ShopifyCart

    if (storedId) {
      updated = await addToCart(storedId, variantId)
    } else {
      updated = await createCart(variantId)
      localStorage.setItem(CART_KEY, updated.id)
    }

    setCart(updated)
    setIsOpen(true)
  }, [])

  const removeItem = useCallback(
    async (lineId: string) => {
      if (!cart) return
      const updated = await removeFromCart(cart.id, lineId)
      setCart(updated)
    },
    [cart]
  )

  const cartCount = cart?.totalQuantity ?? 0

  return (
    <CartContext.Provider
      value={{
        cart,
        isOpen,
        cartCount,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addItem,
        removeItem,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
