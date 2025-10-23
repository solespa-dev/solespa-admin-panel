const genTarget = (folderName: string) => [
  `stealzone`,
  `stealzone/*/index.{ts,js,mjs,mts}`,
  `stealzone/**`,
];

export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: true },
  extends: ['@chui/client-admin-panel'],
  vite: {
    server: { fs: { allow: ['../../../..'] } },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData:
            '@use "@/assets/styles/variable.scss" as *; @use "@chui/shared/cozi-theme" as *;',
        },
      },
    },
  },
  nitro: { prerender: { autoSubfolderIndex: false } },
  imports: { dirs: [...genTarget('composables')] },
  plugins: ['~/plugins/chartjs'],
  app: { head: { title: 'stealzone' } },

  // Disable SSR for Cloudflare Pages
  ssr: false,

  // build: { transpile: ['unenv'] },
  runtimeConfig: {
    public: {
      initialRoute: '/',
      baseURL: process.env.BASE_URL,
      authFree: process.env.AUTH_FREE == 'true',
      permissionFree: process.env.PERMISSION_FREE == 'true',
      messageBaseURL: process.env.MESSAGE_BASE_URL,
      messageChannelKey: process.env.MESSAGE_CHANNEL_KEY,
      messageAccountKey: process.env.MESSAGE_ACCOUNT_KEY,
      objectBaseURL: process.env.OBJECT_BASE_URL,
      objectBucket: process.env.OBJECT_BUCKET,
      customerSiteUrl: process.env.CUSTOMER_SITE_URL,
      guardPublicKey: process.env.GUARD_PUBLIC_KEY,
      signInPath: '/staff/sign-in',
      dbName: 'ch-stealzone-db',
      dbStoreNames: ['POSHistory'],
      theme: {
        colors: {
          primary: '#1b44ad',
          primaryLight: '#e3e8f6',
          successLight: 'rgb(199, 230, 171)',
          errorLight: 'rgb(244, 200, 199)',
          warning: '#b38f07',
          warningLight: 'rgb(245, 235, 176)',
          lavender: '#683cc2',
          disabled: '#eeeeee',
        },
      },
    },
  },

  modules: ['@nuxtjs/robots', '@vite-pwa/nuxt'],
  pwa: {
    manifest: {
      name: 'Stealzone',
      short_name: 'Stealzone',
      description: 'Stealzone',
      theme_color: '#1b44ad',
      background_color: '#1b44ad',
      icons: [
        { src: 'logo/logo-64.png', sizes: '64x64', type: 'image/png' },
        { src: 'logo/logo-144.png', sizes: '144x144', type: 'image/png' },
        { src: 'logo/logo-192.png', sizes: '192x192', type: 'image/png' },
        { src: 'logo/logo-512.png', sizes: '512x512', type: 'image/png' },
      ],
    },
    workbox: { navigateFallback: '/' },
  },
  site: { indexable: false },
  robots: { rules: [{ userAgent: '*', disallow: '/' }] },
});
