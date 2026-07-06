export type ProductShape = 'ring' | 'diamond' | 'stripes' | 'stack' | 'smallDiamond' | 'dots'

export type ProductCategory = '陶器' | '刺繍雑貨' | 'ミニチュア装飾' | '織物' | 'ギフトセット'

export interface Product {
  id: string
  ja: string
  en: string
  category: ProductCategory
  price: number
  bg: string
  iconColor: string
  shape: ProductShape
  description: string
  material: string
  size: string
  origin: string
  care: string
  inStock: boolean
  featured?: boolean
}

export interface CartItem extends Pick<Product, 'id' | 'ja' | 'en' | 'price' | 'bg' | 'iconColor' | 'shape'> {
  qty: number
}

export interface FavoriteItem extends Pick<Product, 'id' | 'ja' | 'en' | 'price' | 'bg' | 'iconColor' | 'shape'> {}

export type Language = 'ja' | 'en'

export type AccountTab = 'orders' | 'profile' | 'addresses' | 'favorites' | 'settings'
