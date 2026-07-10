# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

"Samarkand Market" — a Nuxt 4 storefront for Uzbek handcrafted souvenirs (ceramics, embroidery, textiles) sold in Japan. Bilingual UI (Japanese/English), no backend — data and cart/favorites state are entirely client-side.

## Commands

- `pnpm dev` — start dev server at `http://localhost:3000` (pnpm is the lockfile of record; `package-lock.json` also exists but prefer pnpm)
- `pnpm build` — production build
- `pnpm generate` — static site generation
- `pnpm preview` — preview a production build locally
- No test suite, lint script, or typecheck script is currently configured.

## Architecture

Nuxt 4 with the `app/` source directory convention (routes, components, etc. all live under `app/`, not the project root).

**State**: Pinia stores in `app/stores/` use the setup-function style (`defineStore('x', () => {...})`), not the options style. Two stores (`cart`, `favorites`) persist to `localStorage` under versioned keys (`oasis-cart-v1`, `oasis-favorites-v1`) and follow the same pattern:
- `hydrate()` reads from storage — must be called manually (done once in `app/app.vue` via `onMounted`, since `localStorage` isn't available during SSR)
- `persist()` writes to storage and fires a `window` `CustomEvent` (`oasis-cart-updated`, `oasis-favorites-updated`) so other parts of the UI can react
- Guard storage access with `import.meta.server` / `import.meta.client` rather than `process.client`

The `lang` store holds the current `Language` (`'ja' | 'en'`) and exposes a `t(ja, en)` helper. There is no i18n module — every component/page interpolates both strings directly and switches on `lang.isJa`, e.g. `{{ lang.isJa ? product.ja : product.en }}`. Follow this pattern for any new user-facing text rather than introducing a translation library.

**Data**: `app/data/products.ts` exports a static `PRODUCTS` array (typed as `Product[]`) plus `CATEGORIES` and `DELIVERY_FEE` constants. There is no API/CMS — product data is hardcoded here. Product categories are a closed Japanese-string union (`ProductCategory` in `app/types/index.ts`); English category labels are maintained separately as ad-hoc `catLabels` lookup objects inside pages (see `app/pages/products/index.vue`), not on the type itself.

**Types**: `app/types/index.ts` is the single source of truth for domain types (`Product`, `CartItem`, `FavoriteItem`, `Language`, `AccountTab`, `ProductShape`). `CartItem`/`FavoriteItem` are `Pick<Product, ...>` subsets — when adding a field to what the cart/favorites need to display, update the `Pick` list, the store's copy logic, and `ProductShape`-consuming components together.

**Product visuals**: There are no product photos. Each product has a `bg` (card background color), `iconColor`, and `shape` (one of a fixed set: `ring`, `diamond`, `stripes`, `stack`, `smallDiamond`, `dots`). `app/components/ProductShape.vue` renders these as inline SVG. New products need a `shape` from the existing enum (or a new SVG branch added to `ProductShape.vue`) plus matching `bg`/`iconColor`.

**Styling**: Tailwind, configured in `tailwind.config.ts` with a custom palette (`cream`, `terracotta`, `oasis.*`) and two font families (`Zen Maru Gothic` for display/headings, `Noto Sans JP` for body), loaded via Google Fonts `<link>` tags in `nuxt.config.ts`. Shared component classes (`.btn-primary`, `.btn-outline`, `.btn-terracotta`, `.card`, `.section-eyebrow`, `.section-title`) are defined once in `app/assets/css/main.css` under `@layer components` — reuse these instead of re-declaring button/card styles inline.

**Routing**: File-based under `app/pages/`: `/` (index), `/products` (listing with category/price filtering + sort, driven by a `?cat=` query param), `/products/[id]`, `/account` (tabs are the `AccountTab` union: orders/profile/addresses/favorites/settings).
