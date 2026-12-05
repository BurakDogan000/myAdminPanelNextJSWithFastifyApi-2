# myAdminPanelNextJSWithFastifyApi-2
myAdminPanelNextJSWithFastifyApi-2 with NextJS, Functional component and Redux

Things to do:
    - add total post views for users
    - check all bugs and fix them

## Güncelleme Notları (v0.2.0)

Next.js 15 → **16**, React 19.1 → **19.3**, TypeScript 5.9 → **7.0**, Node 22 → **26 (Docker)**.

Kurulum (eski `node_modules` ve varsa `package-lock.json` silinerek temiz kurulum önerilir):

```bash
rm -rf node_modules package-lock.json .next
npm install
npm run typecheck
npm run lint
npm run build
```

Gereksinim: Node.js >= 22.13.

Önemli değişiklikler:
- **Turbopack** artık varsayılan bundler. Sorun yaşarsan `npm run dev:webpack` / `npm run build:webpack` ile eski bundler'a dönebilirsin.
- `next lint` kaldırıldığı için lint Biome ile çalışır (`npm run lint`); `next build` lint çalıştırmaz. Biome biçimlendirmesi `npm run format` ile yapılır.
- TypeScript 7 ile uyumsuz `typescript-eslint` ve ona bağlı `@eslint-react/eslint-plugin` kaldırıldı; lint ve biçimlendirme Biome yapılandırmasıyla yönetilir.
- `tsconfig.json`: `baseUrl` ve `moduleResolution: node` kaldırıldı; `types/*`, `schemas/*`, `hooks/*` takma adları `paths` ile tanımlandı.
- `next.config.js`: `swcMinify` kaldırıldı; `API_HOST` özel/yerel bir adres ise `images.dangerouslyAllowLocalIP` otomatik açılır (Next 16 bunu varsayılan olarak engeller).
- `global.scss`: `@import '~paket/...'` yazımındaki `~` kaldırıldı (Turbopack desteklemez).
- Kullanılmayan paketler kaldırıldı: `react-scripts`, `react-router`, `mini-css-extract-plugin`, `sass-loader`, `next-absolute-url`, `clone`, `react-color`, `react-data-table-component-extensions`, `@mui/material` ve gereksiz `@types/*` paketleri.
- `eCommerceTabGallery.tsx`: Next 13'te kaldırılan `layout` / `objectFit` proplarının yerine `style` + `sizes` kullanıldı.
