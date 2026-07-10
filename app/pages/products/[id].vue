<script setup lang="ts">
import { PRODUCTS } from '~/data/products'
import { useCartStore } from '~/stores/cart'
import { useFavoritesStore } from '~/stores/favorites'
import { useLangStore } from '~/stores/lang'

const route = useRoute()
const cart = useCartStore()
const favs = useFavoritesStore()
const lang = useLangStore()

const product = computed(() => PRODUCTS.find(p => p.id === route.params.id))
const related = computed(() =>
  product.value
    ? PRODUCTS.filter(p => p.id !== product.value!.id && p.category === product.value!.category).slice(0, 2)
    : []
)

const qty = ref(1)
const inCart = computed(() => product.value ? cart.items.some(i => i.id === product.value!.id) : false)
const isFav = computed(() => product.value ? favs.isFavorite(product.value.id) : false)

function handleCart() {
  if (!product.value) return
  if (inCart.value) {
    // Just show cart (handled by header)
  } else {
    cart.addItem(product.value, qty.value)
  }
}

if (!product.value) {
  throw createError({ statusCode: 404, message: 'Product not found' })
}

useHead(() => ({
  title: product.value
    ? `${lang.isJa ? product.value.ja : product.value.en} | Samarkand Market`
    : 'Samarkand Market',
}))
</script>

<template>
  <div v-if="product" class="max-w-7xl mx-auto px-4 py-10">
    <!-- Breadcrumb -->
    <nav class="text-sm text-gray-400 mb-8">
      <NuxtLink to="/" class="hover:text-gray-700">{{ lang.isJa ? 'ホーム' : 'Home' }}</NuxtLink>
      <span class="mx-2">/</span>
      <NuxtLink to="/products" class="hover:text-gray-700">{{ lang.isJa ? '商品一覧' : 'Products' }}</NuxtLink>
      <span class="mx-2">/</span>
      <span class="text-gray-700">{{ lang.isJa ? product.ja : product.en }}</span>
    </nav>

    <div class="flex flex-col md:flex-row gap-12">
      <!-- Product image -->
      <div class="w-full md:w-96 h-96 rounded-3xl flex-shrink-0 flex items-center justify-center" :style="{ background: product.bg }">
        <ProductShape :shape="product.shape" :color="product.iconColor" :size="160" />
      </div>

      <!-- Product info -->
      <div class="flex-1">
        <p class="text-sm text-oasis-muted mb-1">{{ product.category }}</p>
        <h1 class="font-display text-3xl font-bold text-gray-900 mb-1">{{ lang.isJa ? product.ja : product.en }}</h1>
        <p class="text-gray-400 text-sm mb-4">{{ lang.isJa ? product.en : product.ja }}</p>

        <div class="flex items-center gap-3 mb-5">
          <span class="text-2xl font-bold text-gray-900">¥{{ product.price.toLocaleString() }}</span>
          <button
            class="w-9 h-9 rounded-full border border-oasis-border flex items-center justify-center transition-colors hover:bg-gray-50"
            :class="isFav ? 'text-terracotta border-terracotta/40' : 'text-gray-400'"
            @click="favs.toggle(product)"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path v-if="isFav" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              <path v-else d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z"/>
            </svg>
          </button>
        </div>

        <p class="text-gray-600 leading-relaxed mb-6">{{ product.description }}</p>

        <!-- Specs table -->
        <table class="w-full text-sm mb-7 border border-oasis-border rounded-xl overflow-hidden">
          <tbody>
            <tr v-for="row in [
              { ja: '素材', en: 'Material', val: product.material },
              { ja: 'サイズ', en: 'Size', val: product.size },
              { ja: '産地', en: 'Origin', val: product.origin },
              { ja: 'お手入れ', en: 'Care', val: product.care },
              { ja: '在庫状況', en: 'Stock', val: product.inStock ? (lang.isJa ? '在庫あり' : 'In stock') : (lang.isJa ? '在庫なし' : 'Out of stock') },
            ]" :key="row.ja" class="border-b border-oasis-border last:border-b-0">
              <th class="text-left px-4 py-3 text-gray-500 font-normal bg-gray-50/50 w-28">{{ lang.isJa ? row.ja : row.en }}</th>
              <td class="px-4 py-3 text-gray-900" :class="row.ja === '在庫状況' && product.inStock ? 'text-green-600 font-medium' : ''">{{ row.val }}</td>
            </tr>
          </tbody>
        </table>

        <!-- Qty + Cart -->
        <div class="flex items-center gap-3">
          <div class="flex items-center border border-oasis-border rounded-full overflow-hidden">
            <button
              class="w-10 h-11 flex items-center justify-center text-lg hover:bg-gray-100 transition-colors"
              @click="qty = Math.max(1, qty - 1)"
            >−</button>
            <span class="w-10 text-center text-sm font-medium">{{ qty }}</span>
            <button
              class="w-10 h-11 flex items-center justify-center text-lg hover:bg-gray-100 transition-colors"
              @click="qty++"
            >+</button>
          </div>
          <button
            class="w-9 h-9 rounded-full border border-oasis-border flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-300 transition-colors"
            @click="cart.removeItem(product.id)"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
          <button
            class="btn-primary flex-1 py-3"
            :class="inCart ? 'bg-gray-700' : ''"
            @click="handleCart"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {{ inCart ? (lang.isJa ? 'カートを見る' : 'View cart') : (lang.isJa ? 'カートに追加' : 'Add to cart') }}
          </button>
        </div>
      </div>
    </div>

    <!-- Related products -->
    <div v-if="related.length > 0" class="mt-20">
      <h2 class="font-display text-xl font-bold text-gray-900 mb-6">
        {{ lang.isJa ? 'あわせて見られている商品' : 'You may also like' }}
      </h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <NuxtLink
          v-for="r in related" :key="r.id"
          :to="`/products/${r.id}`"
          class="card overflow-hidden hover:shadow-md transition-shadow"
        >
          <div class="h-36 flex items-center justify-center" :style="{ background: r.bg }">
            <ProductShape :shape="r.shape" :color="r.iconColor" :size="64" />
          </div>
          <div class="p-3">
            <p class="font-display font-bold text-sm text-gray-900">{{ lang.isJa ? r.ja : r.en }}</p>
            <p v-if="lang.isJa" class="text-xs text-gray-400">{{ r.en }}</p>
            <p class="text-gray-900 font-bold mt-1 text-sm">¥{{ r.price.toLocaleString() }}</p>
          </div>
        </NuxtLink>
      </div>
    </div>

    <!-- Trust badges -->
    <div class="mt-16 grid md:grid-cols-3 gap-6">
      <div v-for="b in [
        { icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4', ja: '日本国内配送', en: 'Japan-wide delivery' },
        { icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', ja: '安心・安全なお支払い', en: 'Secure payments' },
        { icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z', ja: '手作り・本物保証', en: 'Authenticity guarantee' },
      ]" :key="b.ja" class="flex items-center gap-3 p-4 card">
        <div class="w-10 h-10 rounded-xl bg-terracotta/10 flex-shrink-0 flex items-center justify-center">
          <svg class="w-5 h-5 text-terracotta" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" :d="b.icon" />
          </svg>
        </div>
        <p class="font-medium text-sm text-gray-700">{{ lang.isJa ? b.ja : b.en }}</p>
      </div>
    </div>
  </div>
</template>
