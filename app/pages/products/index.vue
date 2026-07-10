<script setup lang="ts">
import { PRODUCTS, CATEGORIES } from '~/data/products'
import { useLangStore } from '~/stores/lang'
import type { ProductCategory } from '~/types'

const lang = useLangStore()
const route = useRoute()

const selectedCats = ref<ProductCategory[]>([])
const priceMax = ref(10000)
const sortBy = ref<'popular' | 'price-asc' | 'price-desc' | 'new'>('popular')

const catLabels: Record<string, string> = {
  '陶器': 'Ceramics', '刺繍雑貨': 'Embroidery',
  'ミニチュア装飾': 'Miniatures', '織物': 'Woven', 'ギフトセット': 'Gift Sets',
}

// Initialize from query param
watchEffect(() => {
  const cat = route.query.cat as string
  if (cat && CATEGORIES.includes(cat as ProductCategory)) {
    selectedCats.value = [cat as ProductCategory]
  }
})

function toggleCat(cat: ProductCategory) {
  const idx = selectedCats.value.indexOf(cat)
  if (idx >= 0) selectedCats.value.splice(idx, 1)
  else selectedCats.value.push(cat)
}

function reset() {
  selectedCats.value = []
  priceMax.value = 10000
  sortBy.value = 'popular'
}

const filtered = computed(() => {
  let list = PRODUCTS.filter(p =>
    (selectedCats.value.length === 0 || selectedCats.value.includes(p.category)) &&
    p.price <= priceMax.value
  )
  if (sortBy.value === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
  if (sortBy.value === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
  return list
})

useHead({ title: lang.isJa ? '商品一覧 | Samarkand Market' : 'Products | Samarkand Market' })
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 py-10">
    <!-- Breadcrumb -->
    <nav class="text-sm text-gray-400 mb-6">
      <NuxtLink to="/" class="hover:text-gray-700">{{ lang.isJa ? 'ホーム' : 'Home' }}</NuxtLink>
      <span class="mx-2">/</span>
      <span class="text-gray-700">{{ lang.isJa ? '商品一覧' : 'Products' }}</span>
    </nav>

    <h1 class="font-display text-3xl font-bold text-gray-900 mb-1">{{ lang.isJa ? '商品一覧' : 'All Products' }}</h1>
    <p class="text-gray-500 text-sm mb-8">{{ lang.isJa ? '職人が手作りした、ウズベキスタンの逸品をお選びください。' : 'Choose from our handcrafted selection of Uzbek goods.' }}</p>

    <!-- Category chips -->
    <div class="flex flex-wrap gap-2 mb-8">
      <button
        class="px-4 py-1.5 rounded-full text-sm border transition-colors"
        :class="selectedCats.length === 0 ? 'bg-gray-900 text-white border-gray-900' : 'border-oasis-border text-gray-600 hover:border-gray-400'"
        @click="selectedCats = []"
      >{{ lang.isJa ? 'すべて' : 'All' }}</button>
      <button
        v-for="cat in CATEGORIES" :key="cat"
        class="px-4 py-1.5 rounded-full text-sm border transition-colors"
        :class="selectedCats.includes(cat) ? 'bg-gray-900 text-white border-gray-900' : 'border-oasis-border text-gray-600 hover:border-gray-400'"
        @click="toggleCat(cat)"
      >{{ lang.isJa ? cat : catLabels[cat] }}</button>
    </div>

    <div class="flex gap-8">
      <!-- Sidebar -->
      <aside class="hidden md:block w-56 flex-shrink-0">
        <div class="card p-5 space-y-6">
          <div class="flex items-center justify-between">
            <h3 class="font-medium text-sm text-gray-700">{{ lang.isJa ? '絞り込み' : 'Filters' }}</h3>
            <button class="text-xs text-terracotta hover:underline" @click="reset">{{ lang.isJa ? 'リセット' : 'Reset' }}</button>
          </div>

          <!-- Category checkboxes -->
          <div>
            <p class="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">{{ lang.isJa ? 'カテゴリー' : 'Category' }}</p>
            <ul class="space-y-2">
              <li v-for="cat in CATEGORIES" :key="cat" class="flex items-center gap-2">
                <input
                  type="checkbox"
                  :id="`cat-${cat}`"
                  :checked="selectedCats.includes(cat)"
                  class="rounded border-oasis-border text-terracotta focus:ring-terracotta/30"
                  @change="toggleCat(cat)"
                />
                <label :for="`cat-${cat}`" class="text-sm text-gray-700 cursor-pointer">{{ lang.isJa ? cat : catLabels[cat] }}</label>
              </li>
            </ul>
          </div>

          <!-- Price range -->
          <div>
            <p class="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">{{ lang.isJa ? '価格帯' : 'Price range' }}</p>
            <input
              type="range" min="0" max="10000" step="500"
              v-model.number="priceMax"
              class="w-full accent-terracotta"
            />
            <p class="text-xs text-gray-500 mt-1">¥0 – ¥{{ priceMax.toLocaleString() }}</p>
          </div>

          <!-- Authenticity badge -->
          <div class="bg-terracotta/5 rounded-xl p-3 flex gap-2 items-start">
            <div class="w-6 h-6 rounded-full bg-terracotta/15 flex-shrink-0 flex items-center justify-center mt-0.5">
              <svg class="w-3.5 h-3.5 text-terracotta" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" clip-rule="evenodd"/></svg>
            </div>
            <p class="text-xs text-gray-600 leading-relaxed">
              {{ lang.isJa ? 'すべて職人による正真正銘の手作り品です。' : 'All items are authentically handcrafted.' }}
            </p>
          </div>
        </div>
      </aside>

      <!-- Product grid -->
      <div class="flex-1 min-w-0">
        <div class="flex items-center justify-between mb-5">
          <p class="text-sm text-gray-500">{{ filtered.length }}{{ lang.isJa ? '件の商品' : ' products' }}</p>
          <select v-model="sortBy" class="text-sm border border-oasis-border rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-1 focus:ring-terracotta/30">
            <option value="popular">{{ lang.isJa ? '人気順' : 'Most popular' }}</option>
            <option value="price-asc">{{ lang.isJa ? '価格が安い順' : 'Price: low to high' }}</option>
            <option value="price-desc">{{ lang.isJa ? '価格が高い順' : 'Price: high to low' }}</option>
            <option value="new">{{ lang.isJa ? '新着順' : 'Newest' }}</option>
          </select>
        </div>

        <div v-if="filtered.length > 0" class="grid grid-cols-2 lg:grid-cols-3 gap-4">
          <ProductCard v-for="p in filtered" :key="p.id" :product="p" />
        </div>
        <div v-else class="text-center py-20 text-gray-400">
          <p class="text-lg font-medium mb-2">{{ lang.isJa ? '該当する商品がありません' : 'No products found' }}</p>
          <button class="text-sm text-terracotta hover:underline" @click="reset">{{ lang.isJa ? '絞り込みをリセット' : 'Reset filters' }}</button>
        </div>
      </div>
    </div>
  </div>
</template>
