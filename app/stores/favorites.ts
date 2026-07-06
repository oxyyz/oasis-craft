import { defineStore } from 'pinia'
import type { FavoriteItem, Product } from '~/types'

const STORAGE_KEY = 'oasis-favorites-v1'

function loadFromStorage(): FavoriteItem[] {
  if (import.meta.server) return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export const useFavoritesStore = defineStore('favorites', () => {
  const items = ref<FavoriteItem[]>([])

  function hydrate() {
    items.value = loadFromStorage()
  }

  function persist() {
    if (import.meta.client) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
      window.dispatchEvent(new CustomEvent('oasis-favorites-updated'))
    }
  }

  function toggle(product: Pick<Product, 'id' | 'ja' | 'en' | 'price' | 'bg' | 'iconColor' | 'shape'>) {
    const idx = items.value.findIndex(i => i.id === product.id)
    if (idx >= 0) {
      items.value.splice(idx, 1)
    } else {
      items.value.push({ id: product.id, ja: product.ja, en: product.en, price: product.price, bg: product.bg, iconColor: product.iconColor, shape: product.shape })
    }
    persist()
  }

  function remove(id: string) {
    items.value = items.value.filter(i => i.id !== id)
    persist()
  }

  function isFavorite(id: string) {
    return items.value.some(i => i.id === id)
  }

  const count = computed(() => items.value.length)

  return { items, hydrate, toggle, remove, isFavorite, count }
})
