<script setup lang="ts">
import { useFavoritesStore } from '~/stores/favorites'
import { useLangStore } from '~/stores/lang'
import type { AccountTab } from '~/types'

const favs = useFavoritesStore()
const lang = useLangStore()
const route = useRoute()

const activeTab = ref<AccountTab>((route.query.tab as AccountTab) || 'orders')

const tabs: { key: AccountTab; ja: string; en: string }[] = [
  { key: 'orders', ja: 'ご注文履歴', en: 'My Orders' },
  { key: 'profile', ja: 'プロフィール', en: 'Profile' },
  { key: 'addresses', ja: '住所', en: 'Addresses' },
  { key: 'favorites', ja: 'マイフェイバリット', en: 'Favorites' },
  { key: 'settings', ja: '設定', en: 'Settings' },
]

const emailNotif = ref(true)
const orderNotif = ref(true)

useHead({ title: lang.isJa ? 'マイアカウント | Samarkand Market' : 'My Account | Samarkand Market' })
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 py-10">
    <!-- Profile header -->
    <div class="card p-6 flex items-center gap-4 mb-6">
      <div class="w-16 h-16 rounded-full bg-gray-600 flex items-center justify-center text-white text-2xl font-display font-bold flex-shrink-0">花</div>
      <div>
        <div class="flex items-center gap-2">
          <h1 class="font-display font-bold text-xl text-gray-900">Hanako Tanaka</h1>
          <span class="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">Member</span>
        </div>
        <p class="text-sm text-oasis-muted">hanako.tanaka@example.com</p>
      </div>
    </div>

    <!-- Tabs -->
    <div class="flex gap-2 flex-wrap mb-6">
      <button
        v-for="tab in tabs" :key="tab.key"
        class="px-4 py-2 rounded-full text-sm border transition-colors relative"
        :class="activeTab === tab.key
          ? 'bg-gray-900 text-white border-gray-900'
          : 'border-oasis-border text-gray-600 hover:border-gray-400'"
        @click="activeTab = tab.key"
      >
        {{ lang.isJa ? tab.ja : tab.en }}
        <span
          v-if="tab.key === 'favorites' && favs.count > 0"
          class="absolute -top-1 -right-1 bg-terracotta text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center"
        >{{ favs.count }}</span>
      </button>
    </div>

    <!-- Tab content -->
    <div class="card p-6">
      <!-- Orders -->
      <div v-if="activeTab === 'orders'">
        <h2 class="font-display font-bold text-lg mb-6">{{ lang.isJa ? 'ご注文履歴' : 'Order History' }}</h2>
        <div class="space-y-4">
          <div v-for="order in [
            { id: '#OA-2024-001', date: '2024年12月15日', status: '配送済み', total: 7800, items: '3点' },
            { id: '#OA-2024-002', date: '2024年11月28日', status: '配送済み', total: 4800, items: '1点' },
          ]" :key="order.id" class="border border-oasis-border rounded-xl p-4 flex items-center justify-between">
            <div>
              <p class="font-medium text-sm text-gray-900">{{ order.id }}</p>
              <p class="text-xs text-gray-400 mt-0.5">{{ order.date }} · {{ order.items }}</p>
            </div>
            <div class="text-right">
              <p class="font-bold text-sm">¥{{ order.total.toLocaleString() }}</p>
              <span class="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full">{{ order.status }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Profile -->
      <div v-else-if="activeTab === 'profile'">
        <h2 class="font-display font-bold text-lg mb-6">{{ lang.isJa ? 'プロフィール' : 'Profile' }}</h2>
        <div class="space-y-4 max-w-md">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">{{ lang.isJa ? 'お名前' : 'Name' }}</label>
            <input type="text" value="Hanako Tanaka" class="w-full border border-oasis-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/30" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">{{ lang.isJa ? 'メールアドレス' : 'Email' }}</label>
            <input type="email" value="hanako.tanaka@example.com" class="w-full border border-oasis-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/30" />
          </div>
          <button class="btn-primary px-6 py-2.5 text-sm mt-2">{{ lang.isJa ? '保存する' : 'Save changes' }}</button>
        </div>
      </div>

      <!-- Addresses -->
      <div v-else-if="activeTab === 'addresses'">
        <h2 class="font-display font-bold text-lg mb-6">{{ lang.isJa ? '住所管理' : 'Addresses' }}</h2>
        <div class="border border-oasis-border rounded-xl p-4 mb-4">
          <div class="flex justify-between items-start">
            <div>
              <p class="font-medium text-sm text-gray-900">Hanako Tanaka</p>
              <p class="text-sm text-gray-500 mt-0.5">〒150-0001 東京都渋谷区神宮前1-1-1</p>
            </div>
            <span class="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{{ lang.isJa ? 'デフォルト' : 'Default' }}</span>
          </div>
        </div>
        <button class="btn-outline text-sm px-5 py-2.5">{{ lang.isJa ? '新しい住所を追加' : 'Add new address' }}</button>
      </div>

      <!-- Favorites -->
      <div v-else-if="activeTab === 'favorites'">
        <h2 class="font-display font-bold text-lg mb-6">{{ lang.isJa ? 'マイフェイバリット' : 'My Favorites' }}</h2>
        <div v-if="favs.items.length === 0" class="text-center py-12 text-gray-400">
          <svg class="w-12 h-12 mx-auto mb-4 opacity-30" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <p class="font-medium">{{ lang.isJa ? 'お気に入りはまだありません' : 'No favorites yet' }}</p>
          <NuxtLink to="/products" class="text-sm text-terracotta hover:underline mt-2 inline-block">
            {{ lang.isJa ? '商品を見る' : 'Browse products' }}
          </NuxtLink>
        </div>
        <div v-else class="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div v-for="item in favs.items" :key="item.id" class="card overflow-hidden group">
            <div class="h-32 flex items-center justify-center relative" :style="{ background: item.bg }">
              <ProductShape :shape="item.shape" :color="item.iconColor" :size="56" />
              <button
                class="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/80 flex items-center justify-center text-terracotta hover:bg-white transition-colors"
                @click="favs.remove(item.id)"
              >
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              </button>
            </div>
            <div class="p-3">
              <NuxtLink :to="`/products/${item.id}`" class="font-medium text-sm text-gray-900 hover:text-terracotta line-clamp-1">
                {{ lang.isJa ? item.ja : item.en }}
              </NuxtLink>
              <p class="text-gray-900 font-bold text-sm mt-1">¥{{ item.price.toLocaleString() }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Settings -->
      <div v-else-if="activeTab === 'settings'">
        <h2 class="font-display font-bold text-lg mb-6">{{ lang.isJa ? '設定' : 'Settings' }}</h2>
        <div class="space-y-6 max-w-md">
          <!-- Language -->
          <div>
            <p class="text-sm font-medium text-gray-700 mb-3">{{ lang.isJa ? '表示言語' : 'Preferred Language' }}</p>
            <div class="flex gap-2">
              <button
                class="px-4 py-2 rounded-full text-sm border transition-colors"
                :class="lang.isJa ? 'bg-gray-900 text-white border-gray-900' : 'border-oasis-border text-gray-600'"
                @click="lang.setLang('ja')"
              >日本語</button>
              <button
                class="px-4 py-2 rounded-full text-sm border transition-colors"
                :class="!lang.isJa ? 'bg-gray-900 text-white border-gray-900' : 'border-oasis-border text-gray-600'"
                @click="lang.setLang('en')"
              >English</button>
            </div>
          </div>

          <!-- Notifications -->
          <div>
            <p class="text-sm font-medium text-gray-700 mb-3">{{ lang.isJa ? '通知設定' : 'Notifications' }}</p>
            <div class="space-y-3">
              <label class="flex items-center justify-between py-3 border-b border-oasis-border">
                <div>
                  <p class="text-sm font-medium text-gray-900">{{ lang.isJa ? 'メール通知' : 'Email Notifications' }}</p>
                  <p class="text-xs text-gray-400">{{ lang.isJa ? '新着商品・セール情報をお知らせします。' : 'Get news on new arrivals and offers.' }}</p>
                </div>
                <button
                  class="relative w-11 h-6 rounded-full transition-colors"
                  :class="emailNotif ? 'bg-oasis-teal' : 'bg-gray-200'"
                  @click="emailNotif = !emailNotif"
                >
                  <span
                    class="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform"
                    :class="emailNotif ? 'translate-x-5' : 'translate-x-0.5'"
                  />
                </button>
              </label>
              <label class="flex items-center justify-between py-3">
                <div>
                  <p class="text-sm font-medium text-gray-900">{{ lang.isJa ? '注文アップデート' : 'Order Updates' }}</p>
                  <p class="text-xs text-gray-400">{{ lang.isJa ? '配送・お届け状況をお知らせします。' : 'Get notified about shipping and delivery status.' }}</p>
                </div>
                <button
                  class="relative w-11 h-6 rounded-full transition-colors"
                  :class="orderNotif ? 'bg-oasis-teal' : 'bg-gray-200'"
                  @click="orderNotif = !orderNotif"
                >
                  <span
                    class="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform"
                    :class="orderNotif ? 'translate-x-5' : 'translate-x-0.5'"
                  />
                </button>
              </label>
            </div>
          </div>

          <div class="pt-2 space-y-2">
            <button class="w-full btn-outline py-2.5 text-sm">{{ lang.isJa ? 'ログアウト' : 'Logout' }}</button>
            <button class="w-full text-sm text-gray-400 hover:text-red-500 py-2 transition-colors">{{ lang.isJa ? 'アカウントを削除' : 'Delete Account' }}</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
