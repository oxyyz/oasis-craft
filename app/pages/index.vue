<script setup lang="ts">
import { PRODUCTS } from '~/data/products'
import { useLangStore } from '~/stores/lang'
import { useCartStore } from '~/stores/cart'

const lang = useLangStore()
const cart = useCartStore()

const featured = PRODUCTS.filter(p => p.featured)
const categories = [
  { key: '陶器', en: 'Ceramics', icon: 'ring', color: '#c8693a', bg: '#f0e4d4' },
  { key: '刺繍雑貨', en: 'Embroidery', icon: 'diamond', color: '#5d7a7a', bg: '#d8ecec' },
  { key: 'ミニチュア装飾', en: 'Miniatures', icon: 'smallDiamond', color: '#c8693a', bg: '#f5ede6' },
  { key: 'ギフトセット', en: 'Gift Sets', icon: 'stack', color: '#8b7355', bg: '#efe8dc' },
]

const giftSets = PRODUCTS.filter(p => p.category === 'ギフトセット')

const mapEmbedUrl = computed(() =>
  `https://www.google.com/maps?ll=35.7126,139.7038&z=16&hl=${lang.isJa ? 'ja' : 'en'}&output=embed`
)
const openMapsUrl = computed(() =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('東京都新宿区高田馬場3-5-5')}`
)

useHead({ title: 'Samarkand Market — ウズベキスタンの手仕事を、暮らしのそばに' })
</script>

<template>
  <!-- ── Hero ─────────────────────────────────────────────── -->
  <section class="max-w-7xl mx-auto px-4 pt-12 pb-20 flex flex-col md:flex-row items-center gap-12">
    <div class="flex-1 max-w-xl">
      <span class="inline-flex items-center gap-1.5 bg-terracotta/10 text-terracotta text-xs font-medium px-3 py-1 rounded-full mb-5">
        <span class="w-1.5 h-1.5 rounded-full bg-terracotta"></span>
        {{ lang.isJa ? 'ウズベキスタンの手仕事' : 'Handcrafted from Uzbekistan' }}
      </span>
      <h1 class="font-display text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
        {{ lang.isJa ? '遠い国の手仕事を、\n暮らしのそばに' : 'Bringing handcrafted warmth\nfrom Uzbekistan to your home' }}
      </h1>
      <p class="text-gray-500 mb-8 leading-relaxed">
        {{ lang.isJa ? 'Bringing handcrafted warmth from Uzbekistan to your home' : 'ウズベキスタンの職人が一つひとつ丁寧に作った本物の手仕事をお届けします。' }}
      </p>
      <div class="flex gap-3">
        <NuxtLink to="/products" class="btn-terracotta">
          {{ lang.isJa ? '商品を見る' : 'View Products' }}
        </NuxtLink>
        <NuxtLink to="/#story" class="btn-outline">
          {{ lang.isJa ? '私たちの物語' : 'Our Story' }}
        </NuxtLink>
      </div>
      <div class="flex gap-5 mt-6 text-sm text-gray-500">
        <span class="flex items-center gap-1.5">
          <svg class="w-4 h-4 text-terracotta" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
          {{ lang.isJa ? '職人の手作り' : 'Handcrafted' }}
        </span>
        <span class="flex items-center gap-1.5">
          <svg class="w-4 h-4 text-terracotta" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
          {{ lang.isJa ? '日本全国に配送' : 'Japan-wide delivery' }}
        </span>
        <span class="flex items-center gap-1.5">
          <svg class="w-4 h-4 text-terracotta" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
          {{ lang.isJa ? '安心の梱包' : 'Safe packaging' }}
        </span>
      </div>
    </div>

    <!-- Hero visual -->
    <div class="flex-1 flex justify-center items-center gap-4 relative">
      <div class="w-48 h-48 rounded-3xl flex items-center justify-center" style="background:#f0e4d4">
        <ProductShape shape="ring" color="#c8693a" :size="96" />
      </div>
      <div class="flex flex-col gap-4">
        <div class="w-32 h-32 rounded-3xl bg-white shadow-lg flex items-center justify-center">
          <ProductShape shape="smallDiamond" color="#c8693a" :size="60" />
        </div>
        <div class="w-32 h-32 rounded-3xl flex items-center justify-center" style="background:#d8ecec">
          <ProductShape shape="diamond" color="#5d7a7a" :size="60" />
        </div>
      </div>
    </div>
  </section>

  <!-- ── Categories ─────────────────────────────────────── -->
  <section class="max-w-7xl mx-auto px-4 py-16">
    <div class="text-center mb-10">
      <p class="section-eyebrow mb-2">{{ lang.isJa ? 'カテゴリー' : 'Categories' }}</p>
      <h2 class="section-title">{{ lang.isJa ? '手仕事から生まれた逸品' : 'Handcrafted Excellence' }}</h2>
    </div>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <NuxtLink
        v-for="cat in categories" :key="cat.key"
        :to="`/products?cat=${encodeURIComponent(cat.key)}`"
        class="card p-6 flex flex-col items-center gap-4 hover:shadow-md transition-all hover:-translate-y-0.5 group"
      >
        <div class="w-16 h-16 rounded-2xl flex items-center justify-center" :style="{ background: cat.bg }">
          <ProductShape :shape="cat.icon as any" :color="cat.color" :size="40" />
        </div>
        <div class="text-center">
          <p class="font-display font-bold text-gray-900 text-sm">{{ lang.isJa ? cat.key : cat.en }}</p>
        </div>
      </NuxtLink>
    </div>
  </section>

  <!-- ── Popular products ───────────────────────────────── -->
  <section class="max-w-7xl mx-auto px-4 py-16">
    <div class="flex items-end justify-between mb-10">
      <div>
        <p class="section-eyebrow mb-2">{{ lang.isJa ? '人気商品' : 'Popular' }}</p>
        <h2 class="section-title">{{ lang.isJa ? '選ばれている定番アイテム' : 'Best Sellers' }}</h2>
        <p class="text-gray-500 text-sm mt-1">{{ lang.isJa ? '職人が一つひとつ手作りした、温かみのある逸品をご紹介します。' : 'Handcrafted with care by skilled artisans.' }}</p>
      </div>
      <NuxtLink to="/products" class="btn-outline text-sm px-5 py-2.5 hidden md:flex">
        {{ lang.isJa ? 'すべて見る' : 'View all' }}
      </NuxtLink>
    </div>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <ProductCard v-for="product in featured" :key="product.id" :product="product" />
    </div>
  </section>

  <!-- ── About ─────────────────────────────────────────── -->
  <section id="story" class="bg-cream-dark py-20">
    <div class="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
      <div class="w-72 h-72 rounded-3xl flex-shrink-0 flex items-center justify-center bg-[#e8d8c4]">
        <ProductShape shape="ring" color="#c8693a" :size="120" />
      </div>
      <div class="max-w-xl">
        <p class="section-eyebrow mb-3">{{ lang.isJa ? '私たちについて' : 'About Us' }}</p>
        <h2 class="section-title mb-4 leading-tight">
          {{ lang.isJa ? '砂漠のオアシスから届く、手仕事の温もり' : 'Warmth of handcraft from the desert oasis' }}
        </h2>
        <p class="text-gray-600 leading-relaxed mb-4">
          {{ lang.isJa
            ? 'ウズベキスタンの職人たちは、何世代にもわたり受け継がれてきた技術で、ひとつずつ丁寧に器や布を仕上げています。土と炎、糸と手仕事——そこに込められた時間を、日本の暮らしの中にそっと届けたいと考えています。'
            : 'The artisans of Uzbekistan craft each piece with techniques passed down through generations. We bring that time-honored warmth to homes across Japan.'
          }}
        </p>
        <blockquote class="border-l-2 border-terracotta pl-4 text-gray-500 italic text-sm">
          {{ lang.isJa ? '「一つの器に、職人の手の記憶が宿っています」' : '"In every piece, the memory of the craftsman\'s hands lives on."' }}
        </blockquote>
      </div>
    </div>
  </section>

  <!-- ── Gift sets ──────────────────────────────────────── -->
  <section class="max-w-7xl mx-auto px-4 py-20">
    <div class="text-center mb-10">
      <p class="section-eyebrow mb-2">{{ lang.isJa ? 'ギフト' : 'Gifts' }}</p>
      <h2 class="section-title">{{ lang.isJa ? '大切な人へのギフト' : 'Perfect Gifts' }}</h2>
    </div>
    <div class="grid md:grid-cols-3 gap-6 items-stretch">
      <!-- Gift set card -->
      <div v-for="gift in giftSets" :key="gift.id" class="card overflow-hidden flex flex-col">
        <div class="h-48 flex items-center justify-center" :style="{ background: gift.bg }">
          <ProductShape :shape="gift.shape" :color="gift.iconColor" :size="96" />
        </div>
        <div class="p-5 flex-1 flex flex-col">
          <p class="font-display font-bold text-gray-900 mb-2">{{ lang.isJa ? gift.ja : gift.en }}</p>
          <p class="text-sm text-gray-500 flex-1 mb-4">{{ gift.description }}</p>
          <div class="flex items-center justify-between">
            <span class="text-terracotta font-bold text-lg">¥{{ gift.price.toLocaleString() }}</span>
            <button class="btn-primary text-xs py-2 px-4" @click="cart.addItem(gift)">
              {{ lang.isJa ? 'カートに追加' : 'Add to cart' }}
            </button>
          </div>
        </div>
      </div>

      <!-- CTA card -->
      <NuxtLink to="/products?cat=ギフトセット" class="card flex flex-col items-center justify-center p-8 text-center hover:shadow-md transition-shadow bg-terracotta/5 border-terracotta/20">
        <div class="w-16 h-16 rounded-full bg-terracotta/10 flex items-center justify-center mb-4">
          <svg class="w-8 h-8 text-terracotta" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p class="font-display font-bold text-gray-900 mb-1">{{ lang.isJa ? 'ギフトを探す' : 'Find a gift' }}</p>
        <p class="text-sm text-gray-500">{{ lang.isJa ? '全ギフトセットを見る' : 'View all gift sets' }}</p>
      </NuxtLink>
    </div>
  </section>

  <!-- ── Trust badges ──────────────────────────────────── -->
  <section class="bg-cream-dark py-16">
    <div class="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8 text-center">
      <div v-for="badge in [
        { icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4', ja: '日本国内配送', en: 'Japan-wide delivery', subja: '国内の配送センターから、全国どこでも安心してお届けします。', suben: 'Safe delivery anywhere in Japan from our domestic center.' },
        { icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', ja: '安心・安全なお支払い', en: 'Secure payments', subja: 'クレジットカード・各種キャッシュレス決済に対応しています。', suben: 'We accept all major credit cards and cashless payments.' },
        { icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z', ja: '手作り・本物保証', en: 'Authenticity guarantee', subja: 'すべての商品はウズベキスタンの職人による正真正銘の手作り品です。', suben: 'Every item is authentically handcrafted by Uzbek artisans.' },
      ]" :key="badge.ja" class="flex flex-col items-center gap-3">
        <div class="w-12 h-12 rounded-2xl bg-white border border-oasis-border flex items-center justify-center">
          <svg class="w-6 h-6 text-terracotta" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" :d="badge.icon" />
          </svg>
        </div>
        <p class="font-display font-bold text-gray-900">{{ lang.isJa ? badge.ja : badge.en }}</p>
        <p class="text-sm text-gray-500">{{ lang.isJa ? badge.subja : badge.suben }}</p>
      </div>
    </div>
  </section>

  <!-- ── Contact ────────────────────────────────────────── -->
  <section id="contact" class="py-20">
    <div class="max-w-5xl mx-auto px-4">
      <div class="text-center mb-10">
        <p class="section-eyebrow mb-2">{{ lang.isJa ? 'お問い合わせ' : 'Contact' }}</p>
        <h2 class="section-title">{{ lang.isJa ? '店舗情報' : 'Get in Touch' }}</h2>
      </div>
      <div class="card overflow-hidden md:flex">
        <div class="md:w-2/5 relative h-64 md:h-auto" style="background:#e8d8c4">
          <iframe
            :src="mapEmbedUrl"
            class="absolute inset-0 w-full h-full border-0 pointer-events-none grayscale-[15%] contrast-[1.05] saturate-[0.85]"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            :title="lang.isJa ? '店舗の地図' : 'Store location map'"
          />

          <a
            :href="openMapsUrl"
            target="_blank"
            rel="noopener"
            class="absolute top-3 left-3 z-10 flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-gray-700 text-xs font-medium px-3 py-1.5 rounded-full shadow-md hover:text-terracotta transition-colors"
          >
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
            </svg>
            {{ lang.isJa ? 'マップで開く' : 'Open in Maps' }}
          </a>

          <div class="absolute inset-0 pointer-events-none">
            <!-- Ground signal at the exact location -->
            <span class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5">
              <span class="absolute inset-0 rounded-full bg-terracotta/50 animate-ping"></span>
              <span class="absolute inset-0 m-auto w-1.5 h-1.5 rounded-full bg-terracotta/80"></span>
            </span>

            <!-- Pin, tip anchored to the ground signal -->
            <div class="absolute left-1/2 top-1/2" style="transform: translate(-50%, calc(-100% - 3px))">
              <svg class="w-11 h-11 text-terracotta drop-shadow-md" viewBox="0 0 24 24" fill="currentColor">
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742z"
                />
                <!-- Ring motif echoing the ceramics silhouette used across the site -->
                <circle cx="12" cy="10.4" r="3.1" fill="none" stroke="white" stroke-width="1.4" />
                <circle cx="12" cy="10.4" r="0.9" fill="white" />
              </svg>
              <div class="w-3 h-1 mx-auto rounded-full bg-black/20 blur-[1.5px] -mt-1"></div>
            </div>
          </div>
        </div>
        <div class="flex-1 p-8 md:p-10 divide-y divide-oasis-border">
          <div class="flex items-start gap-4 pb-6">
            <div class="w-11 h-11 rounded-full bg-terracotta/10 flex items-center justify-center flex-shrink-0">
              <svg class="w-5 h-5 text-terracotta" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.5-7.5 11.25-7.5 11.25S4.5 18 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
            </div>
            <div>
              <p class="font-display font-bold text-gray-900 mb-1">{{ lang.isJa ? '住所' : 'Address' }}</p>
              <p class="text-sm text-gray-500 leading-relaxed">
                {{ lang.isJa ? '〒169-0075 東京都新宿区高田馬場3-5-5, 3F' : '3-5-5 Takadanobaba, Shinjuku, Tokyo 169-0075, Japan' }}
              </p>
            </div>
          </div>
          <div class="flex items-start gap-4 pt-6">
            <div class="w-11 h-11 rounded-full bg-terracotta/10 flex items-center justify-center flex-shrink-0">
              <svg class="w-5 h-5 text-terracotta" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106a1.125 1.125 0 00-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
            </div>
            <div>
              <p class="font-display font-bold text-gray-900 mb-1">{{ lang.isJa ? '電話番号' : 'Phone' }}</p>
              <p class="text-sm text-gray-500">
                <a href="tel:0369089922" class="hover:text-terracotta transition-colors">036-908-99-22</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ── Newsletter ─────────────────────────────────────── -->
  <section class="max-w-2xl mx-auto px-4 py-20 text-center">
    <p class="section-eyebrow mb-3">{{ lang.isJa ? 'ニュースレター' : 'Newsletter' }}</p>
    <h2 class="section-title mb-3">{{ lang.isJa ? '新着情報をお届けします' : 'Stay up to date' }}</h2>
    <p class="text-gray-500 text-sm mb-6">{{ lang.isJa ? '新商品・セール情報をメールでお知らせします。' : 'Get notified about new arrivals and special offers.' }}</p>
    <form class="flex gap-2 max-w-md mx-auto" @submit.prevent>
      <input
        type="email"
        :placeholder="lang.isJa ? 'メールアドレス' : 'Email address'"
        class="flex-1 px-4 py-3 rounded-full border border-oasis-border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
      />
      <button type="submit" class="btn-terracotta px-6 py-3 whitespace-nowrap">
        {{ lang.isJa ? '登録する' : 'Subscribe' }}
      </button>
    </form>
  </section>
</template>
