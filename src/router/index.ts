import {
  createRouter,
  createWebHistory,
  createMemoryHistory,
  type RouteRecordRaw,
} from 'vue-router'
import enMessages from '@/locales/en.json'

/** Read a dot-separated key from the English translations. */
function t(key: string): string {
  const parts = key.split('.')
  let node: unknown = enMessages
  for (const part of parts) {
    if (node && typeof node === 'object') node = (node as Record<string, unknown>)[part]
    else return ''
  }
  return typeof node === 'string' ? node : ''
}

const BASE_TITLE = 'Satoshi Fighters — Free Bitcoin RPG'

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Landing',
    component: () => import('../views/Landing.vue'),
    meta: {
      title: 'Satoshi Fighters — Free Bitcoin-Powered RPG Browser Game',
      description: t('landing.hero.desc'),
    },
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('../views/About.vue'),
    meta: {
      title: 'About Satoshi Fighters — Bitcoin RPG Game',
      description: t('about.lead'),
    },
  },
  {
    path: '/guide',
    name: 'Guide',
    component: () => import('../views/Guide.vue'),
    meta: {
      title: 'Complete Game Guide — Satoshi Fighters',
      description: t('guide.lead'),
    },
  },
  {
    path: '/blog',
    name: 'Blog',
    component: () => import('../views/Blog.vue'),
    meta: {
      title: 'News & Updates — Satoshi Fighters',
      description: t('blog.lead'),
    },
  },
  {
    path: '/blog/:slug',
    name: 'BlogPostSlug',
    component: () => import('../views/BlogPost.vue'),
    props: true,
    meta: { title: 'Blog — Satoshi Fighters' },
  },
  {
    path: '/contact',
    name: 'Contact',
    component: () => import('../views/Contact.vue'),
    meta: {
      title: 'Contact Us — Satoshi Fighters',
      description: t('contact.lead'),
    },
  },
  {
    path: '/arena-preview',
    name: 'ArenaPreview',
    component: () => import('../views/ArenaPreview.vue'),
    meta: {
      title: 'Live Arena Preview — See the Game in Action | Satoshi Fighters',
      description: t('arenaPreview.subtitle'),
    },
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue'),
    meta: { title: 'Login — Satoshi Fighters' },
  },
  {
    path: '/signup',
    name: 'Signup',
    component: () => import('../views/Signup.vue'),
    meta: { title: 'Create Account — Satoshi Fighters' },
  },
  {
    path: '/privacy',
    name: 'Privacy',
    component: () => import('../views/Privacy.vue'),
    meta: {
      title: 'Privacy Policy — Satoshi Fighters',
      description: t('privacy.s1.p'),
    },
  },
  {
    path: '/terms',
    name: 'Terms',
    component: () => import('../views/Terms.vue'),
    meta: {
      title: 'Terms of Service — Satoshi Fighters',
      description: t('terms.s2.p'),
    },
  },
  {
    path: '/auth/callback',
    name: 'AuthCallback',
    component: () => import('../views/AuthCallback.vue'),
    meta: { title: 'Satoshi Fighters' },
  },
  {
    path: '/restore-password',
    name: 'RestorePassword',
    component: () => import('../views/RestorePassword.vue'),
    meta: { title: 'Restore Password — Satoshi Fighters' },
  },
  {
    path: '/my-character',
    name: 'MyCharacter',
    component: () => import('../views/MyCharacter.vue'),
    meta: { title: 'My Character — Satoshi Fighters' },
  },
  {
    path: '/the-arena',
    name: 'TheArena',
    component: () => import('../views/TheArena.vue'),
    meta: { title: 'The Arena — Satoshi Fighters' },
  },
  {
    path: '/bank',
    name: 'Bank',
    component: () => import('../views/TheBank.vue'),
    meta: { title: 'The Bank — Satoshi Fighters' },
  },
  {
    path: '/recent-battles',
    name: 'RecentBattles',
    component: () => import('../views/RecentBattles.vue'),
    meta: { title: 'Recent Battles — Satoshi Fighters' },
  },
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('../views/Settings.vue'),
    meta: { title: 'Settings — Satoshi Fighters' },
  },
]

const router = createRouter({
  history:
    typeof window !== 'undefined'
      ? createWebHistory(import.meta.env.BASE_URL)
      : createMemoryHistory(import.meta.env.BASE_URL),
  routes,
})

router.afterEach((to) => {
  if (typeof document === 'undefined') return
  document.title = (to.meta.title as string) ?? BASE_TITLE

  let descEl = document.querySelector('meta[name="description"]')
  if (!descEl) {
    descEl = document.createElement('meta')
    descEl.setAttribute('name', 'description')
    document.head.appendChild(descEl)
  }
  descEl.setAttribute('content', (to.meta.description as string) ?? t('landing.hero.desc'))
})

export default router
