<script setup lang="ts">
import { useCartStore } from "~/stores/cart";
import { useFavoritesStore } from "~/stores/favorites";
import { useLangStore } from "~/stores/lang";

const cart = useCartStore();
const favs = useFavoritesStore();
const lang = useLangStore();
const cartOpen = ref(false);
const route = useRoute();

const navLinks = computed(() => [
  { path: "/", ja: "ホーム", en: "Home" },
  { path: "/products", ja: "商品一覧", en: "Products" },
  { path: "/products?cat=categories", ja: "カテゴリー", en: "Categories" },
  { path: "/products?cat=ギフトセット", ja: "ギフトセット", en: "Gift Sets" },
  { path: "/#story", ja: "私たちについて", en: "About" },
]);

function isActive(path: string) {
  if (path === "/") return route.path === "/";
  return route.path.startsWith(path.split("?")[0]);
}
</script>

<template>
  <header
    class="sticky top-0 z-30 bg-cream/95 backdrop-blur-sm border-b border-oasis-border"
  >
    <nav
      class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-6"
    >
      <!-- Logo -->
      <NuxtLink to="/" class="flex items-center gap-2 flex-shrink-0">
        <div
          class="w-8 h-8 rounded-lg bg-terracotta flex items-center justify-center"
        >
          <svg
            class="w-5 h-5 text-white"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              d="M10 2a8 8 0 100 16A8 8 0 0010 2zm0 14a6 6 0 110-12 6 6 0 010 12zm0-10a4 4 0 100 8 4 4 0 000-8zm0 6a2 2 0 110-4 2 2 0 010 4z"
            />
          </svg>
        </div>
        <div class="leading-tight">
          <p class="font-display font-bold text-sm text-gray-900">
            Oasis Craft
          </p>
          <p class="text-xs text-oasis-muted">オアシスクラフト</p>
        </div>
      </NuxtLink>

      <!-- Nav links -->
      <ul class="hidden md:flex items-center gap-1">
        <li v-for="link in navLinks" :key="link.path">
          <NuxtLink
            :to="link.path"
            class="px-3 py-1.5 text-sm rounded-full transition-colors"
            :class="
              isActive(link.path)
                ? 'text-terracotta font-medium'
                : 'text-gray-600 hover:text-gray-900'
            "
          >
            {{ lang.isJa ? link.ja : link.en }}
          </NuxtLink>
        </li>
      </ul>

      <!-- Right controls -->
      <div class="flex items-center gap-1">
        <!-- Lang toggle -->
        <div
          class="flex rounded-full border border-oasis-border overflow-hidden text-xs"
        >
          <button
            class="px-2.5 py-1 transition-colors"
            :class="
              lang.isJa
                ? 'bg-gray-900 text-white'
                : 'text-gray-500 hover:bg-gray-100'
            "
            @click="lang.setLang('ja')"
          >
            JP
          </button>
          <button
            class="px-2.5 py-1 transition-colors"
            :class="
              !lang.isJa
                ? 'bg-gray-900 text-white'
                : 'text-gray-500 hover:bg-gray-100'
            "
            @click="lang.setLang('en')"
          >
            EN
          </button>
        </div>

        <!-- Search -->
        <button class="p-2 rounded-full text-gray-600 hover:bg-gray-100">
          <svg
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </button>

        <!-- Cart -->
        <button
          class="relative p-2 rounded-full text-gray-600 hover:bg-gray-100"
          @click="cartOpen = true"
        >
          <svg
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <span
            v-if="cart.count > 0"
            class="absolute -top-0.5 -right-0.5 bg-terracotta text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold"
          >
            {{ cart.count > 9 ? "9+" : cart.count }}
          </span>
        </button>

        <!-- Account -->
        <NuxtLink
          to="/account"
          class="relative w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-white text-sm font-bold hover:bg-gray-600"
        >
          花
          <span
            v-if="favs.count > 0"
            class="absolute -top-0.5 -right-0.5 bg-terracotta text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold"
          >
            {{ favs.count > 9 ? "9+" : favs.count }}
          </span>
        </NuxtLink>
      </div>
    </nav>
  </header>

  <CartDrawer :open="cartOpen" @close="cartOpen = false" />
</template>
