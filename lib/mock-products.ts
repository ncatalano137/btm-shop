import { type ShopifyProduct } from './shopify'

const img = (text: string, bg = '111111') =>
  `https://placehold.co/600x800/${bg}/EDEBE4.png?text=${encodeURIComponent(text)}`

export const MOCK_PRODUCTS: ShopifyProduct[] = [
  {
    id: 'mock-1',
    title: 'BTM Army Tracksuit',
    handle: 'btm-army-tracksuit',
    description:
      'Full zip hoodie and jogger set in army green with embroidered BTM logo. Built for those who move with purpose.',
    availableForSale: true,
    priceRange: { minVariantPrice: { amount: '100.00', currencyCode: 'USD' } },
    images: {
      edges: [
        { node: { url: img('BTM\nARMY\nTRACKSUIT', '2d3326'), altText: 'BTM Army Tracksuit' } },
        { node: { url: img('BTM\nARMY\nTRACKSUIT\nDETAIL', '1e2820'), altText: 'BTM Army Tracksuit detail' } },
      ],
    },
    variants: {
      edges: [
        { node: { id: 'mock-1-s', title: 'S', availableForSale: true, price: { amount: '100.00', currencyCode: 'USD' } } },
        { node: { id: 'mock-1-m', title: 'M', availableForSale: true, price: { amount: '100.00', currencyCode: 'USD' } } },
        { node: { id: 'mock-1-l', title: 'L', availableForSale: true, price: { amount: '100.00', currencyCode: 'USD' } } },
        { node: { id: 'mock-1-xl', title: 'XL', availableForSale: false, price: { amount: '100.00', currencyCode: 'USD' } } },
      ],
    },
  },
  {
    id: 'mock-2',
    title: 'BTM Hoodie',
    handle: 'btm-hoodie',
    description:
      'Heavyweight pullover hoodie with the BTM cross logo embroidered on the chest. Heart. Faith. Humility.',
    availableForSale: true,
    priceRange: { minVariantPrice: { amount: '60.00', currencyCode: 'USD' } },
    images: {
      edges: [
        { node: { url: img('BTM\nHOODIE', '1a1a1a'), altText: 'BTM Hoodie' } },
        { node: { url: img('BTM\nHOODIE\nDETAIL', '111111'), altText: 'BTM Hoodie back' } },
      ],
    },
    variants: {
      edges: [
        { node: { id: 'mock-2-s', title: 'S', availableForSale: true, price: { amount: '60.00', currencyCode: 'USD' } } },
        { node: { id: 'mock-2-m', title: 'M', availableForSale: true, price: { amount: '60.00', currencyCode: 'USD' } } },
        { node: { id: 'mock-2-l', title: 'L', availableForSale: true, price: { amount: '60.00', currencyCode: 'USD' } } },
        { node: { id: 'mock-2-xl', title: 'XL', availableForSale: true, price: { amount: '60.00', currencyCode: 'USD' } } },
      ],
    },
  },
  {
    id: 'mock-3',
    title: 'BTM Mesh Shorts — Navy',
    handle: 'btm-mesh-shorts-navy',
    description:
      'Basketball-style mesh shorts with the BTM logo and "God Did" lettering. S–L available.',
    availableForSale: true,
    priceRange: { minVariantPrice: { amount: '45.00', currencyCode: 'USD' } },
    images: {
      edges: [
        { node: { url: img('BTM\nMESH\nSHORTS\nNAVY', '0d1829'), altText: 'BTM Mesh Shorts Navy' } },
      ],
    },
    variants: {
      edges: [
        { node: { id: 'mock-3-s', title: 'S', availableForSale: true, price: { amount: '45.00', currencyCode: 'USD' } } },
        { node: { id: 'mock-3-m', title: 'M', availableForSale: true, price: { amount: '45.00', currencyCode: 'USD' } } },
        { node: { id: 'mock-3-l', title: 'L', availableForSale: true, price: { amount: '45.00', currencyCode: 'USD' } } },
      ],
    },
  },
  {
    id: 'mock-4',
    title: 'BTM Mesh Shorts — Red',
    handle: 'btm-mesh-shorts-red',
    description:
      'Basketball-style mesh shorts in red with the BTM logo and "God Did" lettering. S–L available.',
    availableForSale: true,
    priceRange: { minVariantPrice: { amount: '45.00', currencyCode: 'USD' } },
    images: {
      edges: [
        { node: { url: img('BTM\nMESH\nSHORTS\nRED', '2a0a0a'), altText: 'BTM Mesh Shorts Red' } },
      ],
    },
    variants: {
      edges: [
        { node: { id: 'mock-4-s', title: 'S', availableForSale: true, price: { amount: '45.00', currencyCode: 'USD' } } },
        { node: { id: 'mock-4-m', title: 'M', availableForSale: true, price: { amount: '45.00', currencyCode: 'USD' } } },
        { node: { id: 'mock-4-l', title: 'L', availableForSale: true, price: { amount: '45.00', currencyCode: 'USD' } } },
      ],
    },
  },
  {
    id: 'mock-5',
    title: 'BTM Mesh Shorts — Pink',
    handle: 'btm-mesh-shorts-pink',
    description: 'Limited run pink mesh shorts. Sold out.',
    availableForSale: false,
    priceRange: { minVariantPrice: { amount: '45.00', currencyCode: 'USD' } },
    images: {
      edges: [
        { node: { url: img('BTM\nMESH\nSHORTS\nPINK', '2a1020'), altText: 'BTM Mesh Shorts Pink' } },
      ],
    },
    variants: {
      edges: [
        { node: { id: 'mock-5-s', title: 'S', availableForSale: false, price: { amount: '45.00', currencyCode: 'USD' } } },
        { node: { id: 'mock-5-m', title: 'M', availableForSale: false, price: { amount: '45.00', currencyCode: 'USD' } } },
        { node: { id: 'mock-5-l', title: 'L', availableForSale: false, price: { amount: '45.00', currencyCode: 'USD' } } },
      ],
    },
  },
  {
    id: 'mock-6',
    title: 'BTM T-Shirt — White',
    handle: 'btm-tshirt-white',
    description: 'Clean white tee with the BTM cross logo printed on the chest.',
    availableForSale: true,
    priceRange: { minVariantPrice: { amount: '35.00', currencyCode: 'USD' } },
    images: {
      edges: [
        { node: { url: img('BTM\nTEE\nWHITE', 'e8e8e0'), altText: 'BTM T-Shirt White' } },
      ],
    },
    variants: {
      edges: [
        { node: { id: 'mock-6-s', title: 'S', availableForSale: true, price: { amount: '35.00', currencyCode: 'USD' } } },
        { node: { id: 'mock-6-m', title: 'M', availableForSale: true, price: { amount: '35.00', currencyCode: 'USD' } } },
        { node: { id: 'mock-6-l', title: 'L', availableForSale: true, price: { amount: '35.00', currencyCode: 'USD' } } },
        { node: { id: 'mock-6-xl', title: 'XL', availableForSale: true, price: { amount: '35.00', currencyCode: 'USD' } } },
      ],
    },
  },
  {
    id: 'mock-7',
    title: 'BTM T-Shirt — Black',
    handle: 'btm-tshirt-black',
    description: 'Black tee with the BTM cross logo printed on the chest.',
    availableForSale: true,
    priceRange: { minVariantPrice: { amount: '35.00', currencyCode: 'USD' } },
    images: {
      edges: [
        { node: { url: img('BTM\nTEE\nBLACK', '1a1a1a'), altText: 'BTM T-Shirt Black' } },
      ],
    },
    variants: {
      edges: [
        { node: { id: 'mock-7-s', title: 'S', availableForSale: true, price: { amount: '35.00', currencyCode: 'USD' } } },
        { node: { id: 'mock-7-m', title: 'M', availableForSale: true, price: { amount: '35.00', currencyCode: 'USD' } } },
        { node: { id: 'mock-7-l', title: 'L', availableForSale: true, price: { amount: '35.00', currencyCode: 'USD' } } },
        { node: { id: 'mock-7-xl', title: 'XL', availableForSale: true, price: { amount: '35.00', currencyCode: 'USD' } } },
      ],
    },
  },
  {
    id: 'mock-8',
    title: 'God Did Compression Shirt',
    handle: 'god-did-compression-shirt',
    description:
      '"God Did." Compression fit long sleeve with the BTM logo. Worn under or on its own.',
    availableForSale: true,
    priceRange: { minVariantPrice: { amount: '32.00', currencyCode: 'USD' } },
    images: {
      edges: [
        { node: { url: img('GOD\nDID\nCOMPRESSION', '111111'), altText: 'God Did Compression Shirt' } },
      ],
    },
    variants: {
      edges: [
        { node: { id: 'mock-8-s', title: 'S', availableForSale: true, price: { amount: '32.00', currencyCode: 'USD' } } },
        { node: { id: 'mock-8-m', title: 'M', availableForSale: true, price: { amount: '32.00', currencyCode: 'USD' } } },
        { node: { id: 'mock-8-l', title: 'L', availableForSale: true, price: { amount: '32.00', currencyCode: 'USD' } } },
      ],
    },
  },
]
