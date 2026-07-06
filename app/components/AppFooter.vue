<script setup lang="ts">
import { useLangStore } from "~/stores/lang";
const lang = useLangStore();
</script>

<template>
  <footer class="bg-gray-900 text-gray-300 mt-24">
    <div class="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-4 gap-10">
      <!-- Brand -->
      <div class="md:col-span-2">
        <AppLogo dark class="mb-4" />
        <p class="text-sm leading-relaxed text-gray-400 max-w-xs">
          ウズベキスタンの職人たちが一つひとつ手作りした、本物の手仕事を日本へお届けします。
        </p>
        <p class="text-xs text-gray-500 mt-6">
          © 2025 Oasis Craft. All rights reserved.
        </p>
      </div>

      <!-- Links -->
      <div>
        <h4 class="text-white font-medium text-sm mb-4">
          {{ lang.isJa ? "ショップ" : "Shop" }}
        </h4>
        <ul class="space-y-2 text-sm">
          <li>
            <NuxtLink
              to="/products"
              class="hover:text-white transition-colors"
              >{{ lang.isJa ? "商品一覧" : "All Products" }}</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/products?cat=陶器"
              class="hover:text-white transition-colors"
              >{{ lang.isJa ? "陶器" : "Ceramics" }}</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/products?cat=刺繍雑貨"
              class="hover:text-white transition-colors"
              >{{ lang.isJa ? "刺繍雑貨" : "Embroidery" }}</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/products?cat=ギフトセット"
              class="hover:text-white transition-colors"
              >{{ lang.isJa ? "ギフトセット" : "Gift Sets" }}</NuxtLink
            >
          </li>
        </ul>
      </div>

      <div>
        <h4 class="text-white font-medium text-sm mb-4">
          {{ lang.isJa ? "サポート" : "Support" }}
        </h4>
        <ul class="space-y-2 text-sm">
          <li>
            <a href="#" class="hover:text-white transition-colors">{{
              lang.isJa ? "よくある質問" : "FAQ"
            }}</a>
          </li>
          <li>
            <a href="#" class="hover:text-white transition-colors">{{
              lang.isJa ? "配送について" : "Shipping"
            }}</a>
          </li>
          <li>
            <a href="#" class="hover:text-white transition-colors">{{
              lang.isJa ? "返品・交換" : "Returns"
            }}</a>
          </li>
          <li>
            <a href="#" class="hover:text-white transition-colors">{{
              lang.isJa ? "お問い合わせ" : "Contact"
            }}</a>
          </li>
        </ul>
      </div>
    </div>
  </footer>
</template>
