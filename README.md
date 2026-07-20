# Rejuline

Premium health & skincare landing site — migrated from the Vue 3 RejulineTR project with a completely redesigned UI.

## Stack

- **Next.js 15** (App Router + Turbopack)
- **Tailwind CSS 4**
- **Turborepo**
- **Redux Toolkit** (locale state)
- **Framer Motion**
- **English & Turkish** (`/en/...`, `/tr/...`)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to the Skin Care Oil product page (TR by default, like the Vue site).

## Routes

| Page | English | Turkish |
|------|---------|---------|
| Skin Care Oil | `/en/products/skin-care-oil` | `/tr/urunler/cilt-bakim-yagi` |
| Nodibet | `/en/products/nodibet` | `/tr/urunler/nodibet` |
| Linolife | `/en/products/linolife` | `/tr/urunler/linolife` |
| Tensolin | `/en/products/tensolin` | `/tr/urunler/tensolin` |
| Rose Water | `/en/products/rejuline-rose-water` | `/tr/urunler/rejuline-gul-sulari` |
| Rejutech | `/en/rejutech` | `/tr/rejutech` |
| Protocol / Innovation | `/en/skin-care-protocol` | `/tr/rejuline-yenilikler` |
| Blog | `/en/blog` | `/tr/blog` |
| About | `/en/about-us` | `/tr/hakkimizda` |

## Content & Assets

- Product copy extracted from `RejulineTR/` Vue pages
- Images copied from `RejulineTR/public/` → `apps/web/public/`
- Edit product cards in `apps/web/lib/content/products/*.json`
- Blog posts in `apps/web/lib/content/blog.ts`

## Design

Editorial luxury aesthetic with Rejuline brand colors:
- Navy ink `#0B1D3A`
- Brand blue `#1163AD`
- Coral accent `#F16C2A`
- Fraunces + DM Sans typography
- Bento cards, full-bleed sliders, modal detail panels
