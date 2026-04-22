const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN
const token = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN
const API_VERSION = '2024-10'

export type ShopifyImage = {
  url: string
  altText: string | null
}

export type ShopifyVariant = {
  id: string
  title: string
  availableForSale: boolean
  price: { amount: string; currencyCode: string }
}

export type ShopifyProduct = {
  id: string
  title: string
  handle: string
  description: string
  availableForSale: boolean
  priceRange: {
    minVariantPrice: { amount: string; currencyCode: string }
  }
  images: { edges: { node: ShopifyImage }[] }
  variants: { edges: { node: ShopifyVariant }[] }
}

export type ShopifyCartLine = {
  id: string
  quantity: number
  merchandise: {
    id: string
    title: string
    price: { amount: string; currencyCode: string }
    product: {
      title: string
      handle: string
      images: { edges: { node: ShopifyImage }[] }
    }
  }
}

export type ShopifyCart = {
  id: string
  checkoutUrl: string
  totalQuantity: number
  cost: {
    totalAmount: { amount: string; currencyCode: string }
  }
  lines: { edges: { node: ShopifyCartLine }[] }
}

export function isShopifyConfigured(): boolean {
  return Boolean(domain && token)
}

async function shopifyFetch<T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<T> {
  if (!domain || !token) {
    throw new Error('Shopify environment variables are not configured.')
  }

  const res = await fetch(
    `https://${domain}/api/${API_VERSION}/graphql.json`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': token,
      },
      body: JSON.stringify({ query, variables }),
      next: { revalidate: 60 },
    }
  )

  const json = await res.json()
  if (json.errors) throw new Error(json.errors[0].message)
  return json.data as T
}

// ─── Products ──────────────────────────────────────────────────────────────

export async function getAllProducts(): Promise<ShopifyProduct[]> {
  if (!isShopifyConfigured()) {
    const { MOCK_PRODUCTS } = await import('./mock-products')
    return MOCK_PRODUCTS
  }

  const data = await shopifyFetch<{
    products: { edges: { node: ShopifyProduct }[] }
  }>(`
    query GetAllProducts {
      products(first: 50) {
        edges {
          node {
            id title handle description availableForSale
            priceRange { minVariantPrice { amount currencyCode } }
            images(first: 2) { edges { node { url altText } } }
            variants(first: 20) {
              edges { node { id title availableForSale price { amount currencyCode } } }
            }
          }
        }
      }
    }
  `)
  return data.products.edges.map((e) => e.node)
}

export async function getProductByHandle(
  handle: string
): Promise<ShopifyProduct | null> {
  if (!isShopifyConfigured()) {
    const { MOCK_PRODUCTS } = await import('./mock-products')
    return MOCK_PRODUCTS.find((p) => p.handle === handle) ?? null
  }

  const data = await shopifyFetch<{
    productByHandle: ShopifyProduct | null
  }>(
    `
    query GetProduct($handle: String!) {
      productByHandle(handle: $handle) {
        id title handle description availableForSale
        priceRange { minVariantPrice { amount currencyCode } }
        images(first: 10) { edges { node { url altText } } }
        variants(first: 20) {
          edges { node { id title availableForSale price { amount currencyCode } } }
        }
      }
    }
  `,
    { handle }
  )
  return data.productByHandle
}

// ─── Cart ──────────────────────────────────────────────────────────────────

const CART_FIELDS = `
  id checkoutUrl totalQuantity
  cost { totalAmount { amount currencyCode } }
  lines(first: 50) {
    edges {
      node {
        id quantity
        merchandise {
          ... on ProductVariant {
            id title
            price { amount currencyCode }
            product {
              title handle
              images(first: 1) { edges { node { url altText } } }
            }
          }
        }
      }
    }
  }
`

export async function createCart(variantId: string): Promise<ShopifyCart> {
  const data = await shopifyFetch<{ cartCreate: { cart: ShopifyCart } }>(`
    mutation {
      cartCreate(input: { lines: [{ merchandiseId: "${variantId}", quantity: 1 }] }) {
        cart { ${CART_FIELDS} }
      }
    }
  `)
  return data.cartCreate.cart
}

export async function addToCart(
  cartId: string,
  variantId: string
): Promise<ShopifyCart> {
  const data = await shopifyFetch<{ cartLinesAdd: { cart: ShopifyCart } }>(`
    mutation {
      cartLinesAdd(cartId: "${cartId}", lines: [{ merchandiseId: "${variantId}", quantity: 1 }]) {
        cart { ${CART_FIELDS} }
      }
    }
  `)
  return data.cartLinesAdd.cart
}

export async function removeFromCart(
  cartId: string,
  lineId: string
): Promise<ShopifyCart> {
  const data = await shopifyFetch<{ cartLinesRemove: { cart: ShopifyCart } }>(`
    mutation {
      cartLinesRemove(cartId: "${cartId}", lineIds: ["${lineId}"]) {
        cart { ${CART_FIELDS} }
      }
    }
  `)
  return data.cartLinesRemove.cart
}

export async function getCart(cartId: string): Promise<ShopifyCart | null> {
  const data = await shopifyFetch<{ cart: ShopifyCart | null }>(
    `
    query GetCart($cartId: ID!) {
      cart(id: $cartId) { ${CART_FIELDS} }
    }
  `,
    { cartId }
  )
  return data.cart
}

export function formatPrice(amount: string, currencyCode: string): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
  }).format(parseFloat(amount))
}
