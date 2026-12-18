export type Variant = { id: string; label: string; price: number | null; unit: string }
export type Product = {
  id: number
  sku: string
  name: string
  category: string
  image: string
  gallery: string[]
  description: string
  shortDescription: string
  price: number | null
  startingFrom: boolean
  unit: string
  badge?: string
  grade: 'Standard' | 'Economy' | 'Quote only'
  variants: Variant[]
  colors?: { name: string; hex: string; image: string }[]
}

export const photo = (image: number) => `/img/material-${image}.jpg`
export const imageUrl = (image: string, width = 600) => image.endsWith('.svg') ? image : `/.netlify/images?url=${encodeURIComponent(image)}&w=${width}&fm=webp&q=85`
export const money = (value: number) => `KSh ${value.toLocaleString('en-KE')}`
export const categories = ['All materials', 'Roofing tiles', 'Roofing sheets', 'Building accessories', 'Roofing accessories', 'Fasteners', 'Stone coated roofing', 'Roofing structure']

const catalogue = [
  ['RM-001', 'Royal Zee Tile', 'Roofing tiles', 491, true],
  ['RM-002', 'Royal AlloyZinc Box (Non-coloured)', 'Roofing sheets', 323, false],
  ['RM-003', 'Royal AlloyZinc Corrugated (Non-coloured)', 'Roofing sheets', 323, false],
  ['RM-004', 'Royal Box Profile', 'Roofing sheets', 328, true],
  ['RM-005', 'Royal Bricktile', 'Roofing tiles', 491, true],
  ['RM-006', 'Royal Corrugated Coloured Profile', 'Roofing sheets', 328, true],
  ['RM-007', 'Royal Euro Tile', 'Roofing tiles', 610, false],
  ['RM-008', 'Royal Gypsum Channels', 'Building accessories', 180, false],
  ['RM-009', 'Royal Plainsheet', 'Roofing sheets', 259, true],
  ['RM-010', 'Royal Roll Top', 'Roofing accessories', 448, true],
  ['RM-011', 'Royal Romanlong Tile', 'Roofing tiles', 540, true],
  ['RM-012', 'Royal Roofing Nails', 'Fasteners', 216, false],
  ['RM-013', 'Royal Rubber Washers', 'Fasteners', 112, false],
  ['RM-014', 'Royal Stone Coated Classic', 'Stone coated roofing', 603, false],
  ['RM-015', 'Royal Stone Coated Shingle', 'Stone coated roofing', 603, false],
  ['RM-016', 'Royal Trusses', 'Roofing structure', 40, false],
  ['RM-017', 'Royal Valley', 'Roofing accessories', 258, true],
  ['RM-018', 'Royal Wedge Ridge Cap', 'Roofing accessories', 258, true],
] as const

const products: Product[] = catalogue.map(([sku, name, category, price, startingFrom]) => {
  const image = '/img/catalogue-reference.svg'
  return {
    id: 100 + Number(sku.slice(3)), sku, name, category, price, startingFrom, image, gallery: [image],
    description: 'Ask our sales team to confirm available specifications, pricing units and current selling price.',
    shortDescription: `Catalogue reference ${sku}`,
    grade: 'Quote only', unit: 'Confirm with sales',
    variants: [{ id: 'request', label: 'Specifications to be confirmed', price: null, unit: 'quote' }],
  }
})

export function cataloguePrice(product: Product) {
  return product.price === null ? 'Request price' : `${product.startingFrom ? 'From ' : ''}${money(product.price)}`
}

export function resolveSelection(productId: number, variantId: string, color: string) {
  const product = products.find(item => item.id === productId)
  const variant = product?.variants.find(item => item.id === variantId)
  if (!product || !variant || (color && !product.colors?.some(item => item.name === color))) throw new Error('Invalid product selection')
  return { product, variant }
}

export default products
