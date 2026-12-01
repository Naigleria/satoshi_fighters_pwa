<template>
  <div class="bg-[#0a0500] text-[#f5e6c8] min-h-screen">
    <PublicNav />
    <div class="max-w-[800px] mx-auto py-10 px-6">
      <h1 class="text-[clamp(1.8rem,4vw,2.8rem)] font-black text-amber-500 mb-3">
        {{ $t('blog.title') }}
      </h1>
      <p class="text-base text-amber-300 leading-relaxed mb-10 border-l-3 border-amber-500 pl-4">
        {{ $t('blog.lead') }}
      </p>

      <!-- Post 1 -->
      <article class="border border-[#3d2600] rounded-xl p-8 mb-8 bg-[#0d0700]">
        <div class="flex items-center gap-3 mb-3">
          <span
            class="bg-[#f59e0b22] text-amber-500 border border-[#f59e0b44] text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider"
            >{{ $t('blog.post1.tag') }}</span
          >
          <span class="text-[#a8895a] text-xs">{{ $t('blog.post1.date') }}</span>
        </div>
        <h2
          class="text-[clamp(1.1rem,2.5vw,1.4rem)] font-extrabold text-amber-300 mb-4 leading-snug"
        >
          <router-link
            :to="{ name: 'BlogPostSlug', params: { slug: 'welcome-to-the-arena' } }"
            class="text-amber-300 no-underline hover:text-amber-400"
            >{{ $t('blog.post1.title') }}</router-link
          >
        </h2>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-5">{{ $t('blog.post1.p1') }}</p>
        <router-link
          :to="{ name: 'BlogPostSlug', params: { slug: 'welcome-to-the-arena' } }"
          class="text-amber-500 no-underline text-sm font-semibold hover:underline"
          >{{ $t('blog.readMore') }}</router-link
        >
      </article>

      <!-- Post 2 -->
      <article class="border border-[#3d2600] rounded-xl p-8 mb-8 bg-[#0d0700]">
        <div class="flex items-center gap-3 mb-3">
          <span
            class="bg-[#f59e0b22] text-amber-500 border border-[#f59e0b44] text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider"
            >{{ $t('blog.post2.tag') }}</span
          >
          <span class="text-[#a8895a] text-xs">{{ $t('blog.post2.date') }}</span>
        </div>
        <h2
          class="text-[clamp(1.1rem,2.5vw,1.4rem)] font-extrabold text-amber-300 mb-4 leading-snug"
        >
          <router-link
            :to="{ name: 'BlogPostSlug', params: { slug: 'class-guide' } }"
            class="text-amber-300 no-underline hover:text-amber-400"
            >{{ $t('blog.post2.title') }}</router-link
          >
        </h2>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-5">{{ $t('blog.post2.intro') }}</p>
        <router-link
          :to="{ name: 'BlogPostSlug', params: { slug: 'class-guide' } }"
          class="text-amber-500 no-underline text-sm font-semibold hover:underline"
          >{{ $t('blog.readMore') }}</router-link
        >
      </article>

      <!-- Post 3 -->
      <article class="border border-[#3d2600] rounded-xl p-8 mb-8 bg-[#0d0700]">
        <div class="flex items-center gap-3 mb-3">
          <span
            class="bg-[#f59e0b22] text-amber-500 border border-[#f59e0b44] text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider"
            >{{ $t('blog.post3.tag') }}</span
          >
          <span class="text-[#a8895a] text-xs">{{ $t('blog.post3.date') }}</span>
        </div>
        <h2
          class="text-[clamp(1.1rem,2.5vw,1.4rem)] font-extrabold text-amber-300 mb-4 leading-snug"
        >
          <router-link
            :to="{ name: 'BlogPostSlug', params: { slug: 'beginner-mistakes' } }"
            class="text-amber-300 no-underline hover:text-amber-400"
            >{{ $t('blog.post3.title') }}</router-link
          >
        </h2>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-5">{{ $t('blog.post3.intro') }}</p>
        <router-link
          :to="{ name: 'BlogPostSlug', params: { slug: 'beginner-mistakes' } }"
          class="text-amber-500 no-underline text-sm font-semibold hover:underline"
          >{{ $t('blog.readMore') }}</router-link
        >
      </article>

      <!-- Post 4 -->
      <article class="border border-[#3d2600] rounded-xl p-8 mb-8 bg-[#0d0700]">
        <div class="flex items-center gap-3 mb-3">
          <span
            class="bg-[#f59e0b22] text-amber-500 border border-[#f59e0b44] text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider"
            >{{ $t('blog.post4.tag') }}</span
          >
          <span class="text-[#a8895a] text-xs">{{ $t('blog.post4.date') }}</span>
        </div>
        <h2
          class="text-[clamp(1.1rem,2.5vw,1.4rem)] font-extrabold text-amber-300 mb-4 leading-snug"
        >
          <router-link
            :to="{ name: 'BlogPostSlug', params: { slug: 'lightning-network-explained' } }"
            class="text-amber-300 no-underline hover:text-amber-400"
            >{{ $t('blog.post4.title') }}</router-link
          >
        </h2>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-5">{{ $t('blog.post4.intro') }}</p>
        <router-link
          :to="{ name: 'BlogPostSlug', params: { slug: 'lightning-network-explained' } }"
          class="text-amber-500 no-underline text-sm font-semibold hover:underline"
          >{{ $t('blog.readMore') }}</router-link
        >
      </article>

      <!-- Post 5 -->
      <article class="border border-[#3d2600] rounded-xl p-8 mb-8 bg-[#0d0700]">
        <div class="flex items-center gap-3 mb-3">
          <span
            class="bg-[#f59e0b22] text-amber-500 border border-[#f59e0b44] text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider"
            >{{ $t('blog.post5.tag') }}</span
          >
          <span class="text-[#a8895a] text-xs">{{ $t('blog.post5.date') }}</span>
        </div>
        <h2
          class="text-[clamp(1.1rem,2.5vw,1.4rem)] font-extrabold text-amber-300 mb-4 leading-snug"
        >
          <router-link
            :to="{ name: 'BlogPostSlug', params: { slug: 'banking-strategy' } }"
            class="text-amber-300 no-underline hover:text-amber-400"
            >{{ $t('blog.post5.title') }}</router-link
          >
        </h2>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-5">{{ $t('blog.post5.intro') }}</p>
        <router-link
          :to="{ name: 'BlogPostSlug', params: { slug: 'banking-strategy' } }"
          class="text-amber-500 no-underline text-sm font-semibold hover:underline"
          >{{ $t('blog.readMore') }}</router-link
        >
      </article>

      <!-- Post 6 -->
      <article class="border border-[#3d2600] rounded-xl p-8 mb-8 bg-[#0d0700]">
        <div class="flex items-center gap-3 mb-3">
          <span
            class="bg-[#f59e0b22] text-amber-500 border border-[#f59e0b44] text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider"
            >{{ $t('blog.post6.tag') }}</span
          >
          <span class="text-[#a8895a] text-xs">{{ $t('blog.post6.date') }}</span>
        </div>
        <h2
          class="text-[clamp(1.1rem,2.5vw,1.4rem)] font-extrabold text-amber-300 mb-4 leading-snug"
        >
          <router-link
            :to="{ name: 'BlogPostSlug', params: { slug: 'what-is-a-satoshi' } }"
            class="text-amber-300 no-underline hover:text-amber-400"
            >{{ $t('blog.post6.title') }}</router-link
          >
        </h2>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-5">{{ $t('blog.post6.intro') }}</p>
        <router-link
          :to="{ name: 'BlogPostSlug', params: { slug: 'what-is-a-satoshi' } }"
          class="text-amber-500 no-underline text-sm font-semibold hover:underline"
          >{{ $t('blog.readMore') }}</router-link
        >
      </article>

      <!-- Post 7 -->
      <article class="border border-[#3d2600] rounded-xl p-8 mb-8 bg-[#0d0700]">
        <div class="flex items-center gap-3 mb-3">
          <span
            class="bg-[#f59e0b22] text-amber-500 border border-[#f59e0b44] text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider"
            >{{ $t('blog.post7.tag') }}</span
          >
          <span class="text-[#a8895a] text-xs">{{ $t('blog.post7.date') }}</span>
        </div>
        <h2
          class="text-[clamp(1.1rem,2.5vw,1.4rem)] font-extrabold text-amber-300 mb-4 leading-snug"
        >
          <router-link
            :to="{ name: 'BlogPostSlug', params: { slug: 'pvp-combat-explained' } }"
            class="text-amber-300 no-underline hover:text-amber-400"
            >{{ $t('blog.post7.title') }}</router-link
          >
        </h2>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-5">{{ $t('blog.post7.intro') }}</p>
        <router-link
          :to="{ name: 'BlogPostSlug', params: { slug: 'pvp-combat-explained' } }"
          class="text-amber-500 no-underline text-sm font-semibold hover:underline"
          >{{ $t('blog.readMore') }}</router-link
        >
      </article>

      <!-- Post 8 -->
      <article class="border border-[#3d2600] rounded-xl p-8 mb-8 bg-[#0d0700]">
        <div class="flex items-center gap-3 mb-3">
          <span
            class="bg-[#f59e0b22] text-amber-500 border border-[#f59e0b44] text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider"
            >{{ $t('blog.post8.tag') }}</span
          >
          <span class="text-[#a8895a] text-xs">{{ $t('blog.post8.date') }}</span>
        </div>
        <h2
          class="text-[clamp(1.1rem,2.5vw,1.4rem)] font-extrabold text-amber-300 mb-4 leading-snug"
        >
          <router-link
            :to="{ name: 'BlogPostSlug', params: { slug: 'bitcoin-vs-game-currencies' } }"
            class="text-amber-300 no-underline hover:text-amber-400"
            >{{ $t('blog.post8.title') }}</router-link
          >
        </h2>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-5">{{ $t('blog.post8.intro') }}</p>
        <router-link
          :to="{ name: 'BlogPostSlug', params: { slug: 'bitcoin-vs-game-currencies' } }"
          class="text-amber-500 no-underline text-sm font-semibold hover:underline"
          >{{ $t('blog.readMore') }}</router-link
        >
      </article>

      <!-- Post 9 -->
      <article class="border border-[#3d2600] rounded-xl p-8 mb-8 bg-[#0d0700]">
        <div class="flex items-center gap-3 mb-3">
          <span
            class="bg-[#f59e0b22] text-amber-500 border border-[#f59e0b44] text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider"
            >{{ $t('blog.post9.tag') }}</span
          >
          <span class="text-[#a8895a] text-xs">{{ $t('blog.post9.date') }}</span>
        </div>
        <h2
          class="text-[clamp(1.1rem,2.5vw,1.4rem)] font-extrabold text-amber-300 mb-4 leading-snug"
        >
          <router-link
            :to="{ name: 'BlogPostSlug', params: { slug: 'stamina-tokens-guide' } }"
            class="text-amber-300 no-underline hover:text-amber-400"
            >{{ $t('blog.post9.title') }}</router-link
          >
        </h2>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-5">{{ $t('blog.post9.intro') }}</p>
        <router-link
          :to="{ name: 'BlogPostSlug', params: { slug: 'stamina-tokens-guide' } }"
          class="text-amber-500 no-underline text-sm font-semibold hover:underline"
          >{{ $t('blog.readMore') }}</router-link
        >
      </article>

      <!-- Post 10 -->
      <article class="border border-[#3d2600] rounded-xl p-8 mb-8 bg-[#0d0700]">
        <div class="flex items-center gap-3 mb-3">
          <span
            class="bg-[#f59e0b22] text-amber-500 border border-[#f59e0b44] text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider"
            >{{ $t('blog.post10.tag') }}</span
          >
          <span class="text-[#a8895a] text-xs">{{ $t('blog.post10.date') }}</span>
        </div>
        <h2
          class="text-[clamp(1.1rem,2.5vw,1.4rem)] font-extrabold text-amber-300 mb-4 leading-snug"
        >
          <router-link
            :to="{ name: 'BlogPostSlug', params: { slug: 'future-of-bitcoin-gaming' } }"
            class="text-amber-300 no-underline hover:text-amber-400"
            >{{ $t('blog.post10.title') }}</router-link
          >
        </h2>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-5">{{ $t('blog.post10.intro') }}</p>
        <router-link
          :to="{ name: 'BlogPostSlug', params: { slug: 'future-of-bitcoin-gaming' } }"
          class="text-amber-500 no-underline text-sm font-semibold hover:underline"
          >{{ $t('blog.readMore') }}</router-link
        >
      </article>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import PublicNav from '@/components/PublicNav.vue'
export default defineComponent({
  name: 'Blog',
  components: { PublicNav },
})
</script>
