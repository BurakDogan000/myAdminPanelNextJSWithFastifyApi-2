/**
 * Next.js 16, özel/yerel IP adreslerine giden görsel optimizasyonunu varsayılan olarak engeller
 * (SSRF koruması). API adresi localhost veya özel ağ IP'si (ör. 192.168.x.x) ise
 * `next/image` ile yüklenen API görselleri 400 döner. Bu yüzden yalnızca API_HOST özel bir
 * adres olduğunda izin verilir; remotePatterns zaten sadece API sunucusuna izin verir.
 */
const isPrivateHost = (host) =>
  !!host &&
  (host === 'localhost' ||
    host.endsWith('.local') ||
    /^127\./.test(host) ||
    /^10\./.test(host) ||
    /^192\.168\./.test(host) ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(host) ||
    host === '::1');

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    WEBSITE_PROTOCOL: process.env.WEBSITE_PROTOCOL,
    WEBSITE_HOST: process.env.WEBSITE_HOST,
    WEBSITE_PORT: process.env.WEBSITE_PORT ?? undefined,
    API_PROTOCOL: process.env.API_PROTOCOL,
    API_WEBSOCKET_PROTOCOL: process.env.API_WEBSOCKET_PROTOCOL,
    API_HOST: process.env.API_HOST,
    API_PORT: process.env.API_PORT ?? undefined,
    UPLOAD_FILE_SIZE: process.env.UPLOAD_FILE_SIZE,
    runType: process.env.runType,
  },
  reactStrictMode: false,
  images: {
    //unoptimized: true,
    dangerouslyAllowLocalIP: isPrivateHost(process.env.API_HOST),
    remotePatterns: [
      {
        protocol: process.env.API_PROTOCOL,
        hostname: process.env.API_HOST,
        ...(process.env.API_PORT ? { port: process.env.API_PORT } : {}),
        pathname: '/uploads/**',
      },
    ],
  },
  sassOptions: {
    // Bootstrap 5 ve compass-mixins hâlâ @import / global fonksiyonlar kullanıyor;
    // bunların ürettiği yüzlerce uyarıyı sustur (kendi kodundaki hatalar yine görünür).
    quietDeps: true,
    silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'mixed-decls', 'slash-div'],
  },
  turbopack: {
    resolveAlias: {
      // Webpack döneminden kalan `~paket/...` yollarını (ör. font yolu değişkenleri) Turbopack'te de çöz.
      '~*': '*',
    },
  },
  async rewrites() {
    return [
      /* Theme Content */
      {
        source: '/theme-content/:path*',
        destination: '/:path*',
      },
      /* E Commerce */
      {
        source: '/e-commerce/post/:path*',
        destination: '/post/:path*',
      },
      /* Component */
      {
        source: '/component/edit/:_id',
        destination: '/component/add',
      },
      /* Language */
      {
        source: '/language/edit/:_id',
        destination: '/language/add',
      },
      /* Navigation */
      {
        source: '/navigation/edit/:_id',
        destination: '/navigation/add',
      },
      /* Post */
      {
        source: '/post/:postTypeId/add',
        destination: '/post/add',
      },
      {
        source: '/post/:postTypeId/list',
        destination: '/post/list',
      },
      {
        source: '/post/:postTypeId/edit/:_id',
        destination: '/post/add',
      },
      /* Post Term */
      {
        source: '/post/:postTypeId/term/:termTypeId/add',
        destination: '/post/term/add',
      },
      {
        source: '/post/:postTypeId/term/:termTypeId/list',
        destination: '/post/term/list',
      },
      {
        source: '/post/:postTypeId/term/:termTypeId/edit/:_id',
        destination: '/post/term/add',
      },
      /* User */
      {
        source: '/user/edit/:_id',
        destination: '/user/add',
      },
    ];
  },
};

module.exports = nextConfig;
