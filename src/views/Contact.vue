<template>
  <div class="bg-[#0a0500] text-[#f5e6c8] min-h-screen">
    <PublicNav />
    <div class="max-w-[700px] mx-auto py-10 px-6">
      <h1 class="text-[clamp(1.8rem,4vw,2.8rem)] font-black text-amber-500 mb-3">
        {{ $t('contact.title') }}
      </h1>
      <p class="text-base text-amber-300 leading-relaxed mb-10 border-l-3 border-amber-500 pl-4">
        {{ $t('contact.lead') }}
      </p>

      <!-- Email -->
      <section class="mb-10 border border-[#3d2600] rounded-xl p-8 bg-[#0d0700]">
        <h2 class="text-xl font-bold text-amber-300 mb-3 pb-1.5 border-b border-[#3d2600]">
          {{ $t('contact.emailTitle') }}
        </h2>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('contact.emailDesc') }}</p>
        <a
          href="mailto:contact@satoshi-fighters.com"
          class="inline-block bg-amber-500 text-black font-bold text-sm px-6 py-3 rounded-lg no-underline hover:bg-amber-400 transition-colors"
        >
          contact@satoshi-fighters.com
        </a>
      </section>

      <!-- What to include -->
      <section class="mb-10">
        <h2 class="text-xl font-bold text-amber-300 mb-3 pb-1.5 border-b border-[#3d2600]">
          {{ $t('contact.topicsTitle') }}
        </h2>
        <ul class="space-y-3">
          <li
            v-for="(item, i) in $tm('contact.topics') as string[]"
            :key="i"
            class="flex items-start gap-3 text-[#d6b87a] text-sm leading-relaxed"
          >
            <span class="text-amber-500 font-bold mt-0.5">⚔</span>
            <span>{{ item }}</span>
          </li>
        </ul>
      </section>

      <!-- Response time -->
      <section class="mb-10 border border-[#3d2600] rounded-xl p-6 bg-[#0d0700]">
        <h2 class="text-xl font-bold text-amber-300 mb-2">
          {{ $t('contact.responseTitle') }}
        </h2>
        <p class="text-[#d6b87a] text-sm leading-relaxed">{{ $t('contact.responseDesc') }}</p>
      </section>

      <!-- Quick links -->
      <section class="mb-10">
        <h2 class="text-xl font-bold text-amber-300 mb-4 pb-1.5 border-b border-[#3d2600]">
          {{ $t('contact.quickLinksTitle') }}
        </h2>
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <router-link
            :to="{ name: 'Guide' }"
            class="border border-[#3d2600] rounded-lg p-4 text-center no-underline hover:border-amber-500 transition-colors"
          >
            <div class="text-2xl mb-1">📖</div>
            <div class="text-amber-300 text-sm font-semibold">{{ $t('contact.linkGuide') }}</div>
          </router-link>
          <router-link
            :to="{ name: 'Blog' }"
            class="border border-[#3d2600] rounded-lg p-4 text-center no-underline hover:border-amber-500 transition-colors"
          >
            <div class="text-2xl mb-1">📰</div>
            <div class="text-amber-300 text-sm font-semibold">{{ $t('contact.linkBlog') }}</div>
          </router-link>
          <router-link
            :to="{ name: 'Privacy' }"
            class="border border-[#3d2600] rounded-lg p-4 text-center no-underline hover:border-amber-500 transition-colors"
          >
            <div class="text-2xl mb-1">🔒</div>
            <div class="text-amber-300 text-sm font-semibold">{{ $t('contact.linkPrivacy') }}</div>
          </router-link>
        </div>
      </section>

      <!-- CTA -->
      <div class="text-center py-8 border-t border-[#3d2600]">
        <p class="text-[#d6b87a] text-sm mb-4">{{ $t('contact.ctaText') }}</p>
        <router-link
          :to="{ name: 'Signup' }"
          class="inline-block bg-amber-500 text-black font-bold text-sm px-8 py-3 rounded-lg no-underline hover:bg-amber-400 transition-colors"
        >
          {{ $t('contact.ctaBtn') }}
        </router-link>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import PublicNav from '@/components/PublicNav.vue'
export default defineComponent({
  name: 'Contact',
  components: { PublicNav },
})
</script>
