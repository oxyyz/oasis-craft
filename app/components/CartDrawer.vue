<script setup lang="ts">
import { DELIVERY_FEE } from "~/data/products";
import { useCartStore } from "~/stores/cart";
import { useLangStore } from "~/stores/lang";

defineProps<{ open: boolean }>();
const emit = defineEmits<{ close: [] }>();

const cart = useCartStore();
const lang = useLangStore();
</script>

<template>
  <!-- Backdrop -->
  <Transition name="fade">
    <div
      v-if="open"
      class="fixed inset-0 bg-black/40 z-40"
      @click="emit('close')"
    />
  </Transition>

  <!-- Drawer -->
  <Transition name="slide-right">
    <div
      v-if="open"
      class="fixed right-0 top-0 h-full w-full max-w-sm bg-white z-50 flex flex-col shadow-2xl"
    >
      <!-- Header -->
      <div
        class="flex items-center justify-between p-5 border-b border-oasis-border"
      >
        <h2 class="font-display font-bold text-lg">ショッピングカート</h2>
        <button
          class="p-2 rounded-full hover:bg-gray-100"
          @click="emit('close')"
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
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <!-- Items -->
      <div class="flex-1 overflow-y-auto p-5 space-y-4">
        <div
          v-if="cart.items.length === 0"
          class="flex flex-col items-center justify-center h-full text-center text-oasis-muted py-12"
        >
          <svg
            class="w-12 h-12 mb-4 opacity-30"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <p class="font-medium">カートは空です</p>
          <p class="text-sm mt-1">商品を追加してください</p>
        </div>

        <div
          v-for="item in cart.items"
          :key="item.id"
          class="flex gap-3 items-start"
        >
          <div
            class="w-16 h-16 rounded-xl flex-shrink-0 flex items-center justify-center"
            :style="{ background: item.bg }"
          >
            <ProductShape
              :shape="item.shape"
              :color="item.iconColor"
              :size="36"
            />
          </div>
          <div class="flex-1 min-w-0">
            <p class="font-medium text-sm leading-snug truncate">
              {{ lang.isJa ? item.ja : item.en }}
            </p>
            <p class="text-terracotta font-bold text-sm mt-0.5">
              ¥{{ item.price.toLocaleString() }}
            </p>
            <div class="flex items-center gap-2 mt-2">
              <button
                class="w-6 h-6 rounded-full border border-oasis-border flex items-center justify-center text-sm hover:bg-gray-50"
                @click="cart.setQty(item.id, item.qty - 1)"
              >
                −
              </button>
              <span class="text-sm w-5 text-center">{{ item.qty }}</span>
              <button
                class="w-6 h-6 rounded-full border border-oasis-border flex items-center justify-center text-sm hover:bg-gray-50"
                @click="cart.setQty(item.id, item.qty + 1)"
              >
                +
              </button>
            </div>
          </div>
          <button
            class="p-1 text-gray-400 hover:text-gray-600 mt-0.5"
            @click="cart.removeItem(item.id)"
          >
            <svg
              class="w-4 h-4"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>

      <!-- Footer -->
      <div
        v-if="cart.items.length > 0"
        class="p-5 border-t border-oasis-border space-y-3"
      >
        <div class="flex justify-between text-sm">
          <span class="text-oasis-muted">小計</span>
          <span>¥{{ cart.subtotal.toLocaleString() }}</span>
        </div>
        <div class="flex justify-between text-sm">
          <span class="text-oasis-muted">配送料</span>
          <span>¥{{ DELIVERY_FEE.toLocaleString() }}</span>
        </div>
        <div
          class="flex justify-between font-bold border-t border-oasis-border pt-3"
        >
          <span>合計</span>
          <span>¥{{ cart.total.toLocaleString() }}</span>
        </div>
        <button class="btn-primary w-full py-3" @click="emit('close')">
          レジに進む
        </button>
        <button
          class="btn-outline w-full py-2.5 text-sm"
          @click="emit('close')"
        >
          買い物を続ける
        </button>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-right-enter-active,
.slide-right-leave-active {
  transition: transform 0.3s ease;
}
.slide-right-enter-from,
.slide-right-leave-to {
  transform: translateX(100%);
}
</style>
