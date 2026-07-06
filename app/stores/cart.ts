import { defineStore } from 'pinia'
import type { CartItem, Product } from '~/types'
import { DELIVERY_FEE } from '~/data/products'

const STORAGE_KEY = 'oasis-cart-v1'

function loadFromStorage(): CartItem[] {
  if (import.meta.server) return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])

  function hydrate() {
    items.value = loadFromStorage()
  }

  function persist() {
    if (import.meta.client) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
      window.dispatchEvent(new CustomEvent('oasis-cart-updated'))
    }
  }

  function addItem(product: Pick<Product, 'id' | 'ja' | 'en' | 'price' | 'bg' | 'iconColor' | 'shape'>, qty = 1) {
    const idx = items.value.findIndex(i => i.id === product.id)
    if (idx >= 0) {
      items.value[idx] = { ...items.value[idx], qty: items.value[idx].qty + qty }
    } else {
      items.value.push({ id: product.id, ja: product.ja, en: product.en, price: product.price, bg: product.bg, iconColor: product.iconColor, shape: product.shape, qty })
    }
    persist()
  }

  function setQty(id: string, qty: number) {
    if (qty <= 0) {
      items.value = items.value.filter(i => i.id !== id)
    } else {
      items.value = items.value.map(i => i.id === id ? { ...i, qty } : i)
    }
    persist()
  }

  function removeItem(id: string) {
    items.value = items.value.filter(i => i.id !== id)
    persist()
  }

  function clearCart() {
    items.value = []
    persist()
  }

  const count = computed(() => items.value.reduce((s, i) => s + i.qty, 0))
  const subtotal = computed(() => items.value.reduce((s, i) => s + i.price * i.qty, 0))
  const total = computed(() => subtotal.value + (subtotal.value > 0 ? DELIVERY_FEE : 0))

  return { items, hydrate, addItem, setQty, removeItem, clearCart, count, subtotal, total }
})
