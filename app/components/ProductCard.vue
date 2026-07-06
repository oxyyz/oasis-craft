<script setup lang="ts">
import { useCartStore } from "~/stores/cart";
import { useFavoritesStore } from "~/stores/favorites";
import { useLangStore } from "~/stores/lang";
import type { Product } from "~/types";

const props = defineProps<{
  product: Product;
  compact?: boolean;
}>();

const cart = useCartStore();
const favs = useFavoritesStore();
const lang = useLangStore();

const isFav = computed(() => favs.isFavorite(props.product.id));
const inCart = computed(() =>
  cart.items.some((i) => i.id === props.product.id),
);

function handleCart() {
  if (inCart.value) {
    navigateTo(`/products/${props.product.id}`);
  } else {
    cart.addItem(props.product);
  }
}

function toggleFav(e: MouseEvent) {
  e.preventDefault();
  e.stopPropagation();
  favs.toggle(props.product);
}
</script>

<template>
  <NuxtLink
    :to="`/products/${product.id}`"
    class="card group block overflow-hidden hover:shadow-md transition-shadow"
  >
    <!-- Image area -->
    <div
      class="relative flex items-center justify-center p-8"
      :style="{ background: product.bg }"
    >
      <ProductShape
        :shape="product.shape"
        :color="product.iconColor"
        :size="compact ? 64 : 88"
      />
      <button
        class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center transition-colors hover:bg-white"
        :class="isFav ? 'text-terracotta' : 'text-gray-400'"
        @click="toggleFav"
        :aria-label="isFav ? 'お気に入りを解除' : 'お気に入りに追加'"
      >
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path
            v-if="isFav"
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          />
          <path
            v-else
            d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z"
          />
        </svg>
      </button>
    </div>

    <!-- Info -->
    <div class="p-4">
      <p class="text-xs text-oasis-muted mb-1">{{ product.category }}</p>
      <p class="font-display font-bold text-gray-900 text-sm leading-snug">
        {{ lang.isJa ? product.ja : product.en }}
      </p>
      <p v-if="lang.isJa" class="text-xs text-oasis-muted mt-0.5">
        {{ product.en }}
      </p>
      <p class="text-gray-900 font-bold mt-2 mb-3">
        ¥{{ product.price.toLocaleString() }}
      </p>

      <button
        class="w-full btn-primary text-xs py-2.5"
        :class="inCart ? 'bg-gray-700' : ''"
        @click.prevent="handleCart"
      >
        <svg
          class="w-3.5 h-3.5"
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
        {{ inCart ? "カートを見る" : "カートに追加" }}
      </button>
    </div>
  </NuxtLink>
</template>
