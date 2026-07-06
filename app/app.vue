<script setup lang="ts">
import { useCartStore } from '~/stores/cart'
import { useFavoritesStore } from '~/stores/favorites'

const cart = useCartStore()
const favs = useFavoritesStore()

onMounted(() => {
  cart.hydrate()
  favs.hydrate()
})
</script>

<template>
  <AppHeader />
  <main>
    <NuxtPage />
  </main>
  <AppFooter />
</template>
