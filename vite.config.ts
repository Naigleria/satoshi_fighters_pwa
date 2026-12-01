import { fileURLToPath, URL } from 'node:url'

import { defineConfig, type UserConfig } from 'vite'
import type { ViteSSGOptions } from 'vite-ssg'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import vuetify from 'vite-plugin-vuetify'
import { VitePWA } from 'vite-plugin-pwa'
import tailwindcss from '@tailwindcss/vite'
import enMessages from './src/locales/en.json'

/** Read a dot-separated key from the English translation file. */
function t(key: string): string {
  const parts = key.split('.')
  let node: unknown = enMessages
  for (const part of parts) {
    if (node && typeof node === 'object') node = (node as Record<string, unknown>)[part]
    else return ''
  }
  return typeof node === 'string' ? node : ''
}

const PUBLIC_ROUTES = [
  '/',
  '/about',
  '/guide',
  '/blog',
  '/privacy',
  '/terms',
  '/contact',
  '/arena-preview',
  '/blog/welcome-to-the-arena',
  '/blog/class-guide',
  '/blog/beginner-mistakes',
  '/blog/lightning-network-explained',
  '/blog/banking-strategy',
  '/blog/what-is-a-satoshi',
  '/blog/pvp-combat-explained',
  '/blog/bitcoin-vs-game-currencies',
  '/blog/stamina-tokens-guide',
  '/blog/future-of-bitcoin-gaming',
]

const ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Satoshi Fighters — Free Bitcoin-Powered RPG Browser Game',
    description: t('landing.hero.desc'),
  },
  '/about': {
    title: 'About Satoshi Fighters — Bitcoin RPG Game',
    description: t('about.lead'),
  },
  '/guide': {
    title: 'Complete Game Guide — Satoshi Fighters',
    description: t('guide.lead'),
  },
  '/blog': {
    title: 'News & Updates — Satoshi Fighters',
    description: t('blog.lead'),
  },
  '/privacy': {
    title: 'Privacy Policy — Satoshi Fighters',
    description: t('privacy.s1.p'),
  },
  '/terms': {
    title: 'Terms of Service — Satoshi Fighters',
    description: t('terms.s2.p'),
  },
  '/contact': {
    title: 'Contact Us — Satoshi Fighters',
    description: t('contact.lead'),
  },
  '/arena-preview': {
    title: 'Live Arena Preview — See the Game in Action | Satoshi Fighters',
    description: t('arenaPreview.subtitle'),
  },
  '/blog/welcome-to-the-arena': {
    title: 'Satoshi Fighters Is Now Live — Satoshi Fighters Blog',
    description: t('blog.post1.p1'),
  },
  '/blog/class-guide': {
    title: 'Which Class Should You Choose? — Satoshi Fighters Blog',
    description: t('blog.post2.intro'),
  },
  '/blog/beginner-mistakes': {
    title: '5 Mistakes New Players Make — Satoshi Fighters Blog',
    description: t('blog.post3.intro'),
  },
  '/blog/lightning-network-explained': {
    title: 'Bitcoin Lightning Network Explained — Satoshi Fighters Blog',
    description: t('blog.post4.intro'),
  },
  '/blog/banking-strategy': {
    title: 'Advanced Banking Strategy — Satoshi Fighters Blog',
    description: t('blog.post5.intro'),
  },
  '/blog/what-is-a-satoshi': {
    title: 'What Is a Satoshi? The Smallest Unit of Bitcoin, Explained — Satoshi Fighters Blog',
    description: t('blog.post6.intro'),
  },
  '/blog/pvp-combat-explained': {
    title: 'PvP Combat Explained: How Win Probability Really Works — Satoshi Fighters Blog',
    description: t('blog.post7.intro'),
  },
  '/blog/bitcoin-vs-game-currencies': {
    title:
      'Bitcoin vs. Traditional Game Currencies: Why Real Value Matters — Satoshi Fighters Blog',
    description: t('blog.post8.intro'),
  },
  '/blog/stamina-tokens-guide': {
    title: 'Stamina, Tokens, and Time: How to Play Efficiently — Satoshi Fighters Blog',
    description: t('blog.post9.intro'),
  },
  '/blog/future-of-bitcoin-gaming': {
    title: 'The Future of Bitcoin Gaming: Play-to-Earn and Beyond — Satoshi Fighters Blog',
    description: t('blog.post10.intro'),
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    vue(),
    vueDevTools(),
    vuetify({ autoImport: true }),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Satoshi Fighters',
        short_name: 'Satoshi Fighters',
        description: 'Free browser RPG where you earn real Bitcoin Satoshi by winning PvP battles.',
        theme_color: '#0a0500',
        background_color: '#0a0500',
        display: 'standalone',
        icons: [
          {
            src: '/pwa-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/pwa-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/pwa-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  ssr: {
    // Bundle Vuetify into the SSR output so Vite handles its CSS imports
    // (Node.js can't natively import .css files as ESM modules)
    noExternal: ['vuetify', '@mdi/font', 'vite-plugin-vuetify', 'vue-toastification'],
  },
  ssgOptions: {
    script: 'async',
    formatting: 'minify',
    includedRoutes(paths: string[]) {
      const discovered = paths.filter((p: string) => PUBLIC_ROUTES.includes(p))
      // Add static blog post slugs (dynamic /blog/:slug route won't be auto-discovered)
      const blogPosts = PUBLIC_ROUTES.filter((r) => r.startsWith('/blog/'))
      return [...new Set([...discovered, ...blogPosts])]
    },
    onPageRendered(route: string, html: string) {
      const meta = ROUTE_META[route]
      if (!meta) return html
      // Inject correct <title>
      let result = html.replace(/<title>[^<]*<\/title>/, `<title>${meta.title}</title>`)
      // Inject or replace <meta name="description">
      if (result.includes('name="description"')) {
        result = result.replace(
          /<meta name="description"[^>]*>/,
          `<meta name="description" content="${meta.description}">`,
        )
      } else {
        result = result.replace(
          '</head>',
          `  <meta name="description" content="${meta.description}">
</head>`,
        )
      }
      return result
    },
  },
} as UserConfig & { ssgOptions?: ViteSSGOptions })
