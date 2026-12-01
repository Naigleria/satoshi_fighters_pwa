<template>
  <div class="bg-[#0a0500] text-[#f5e6c8] min-h-screen">
    <PublicNav />
    <div class="max-w-[760px] mx-auto py-10 px-6">
      <h1 class="text-3xl font-extrabold text-amber-500 mb-1">{{ $t('privacy.title') }}</h1>
      <p class="text-[#a8895a] text-sm mb-8">{{ $t('privacy.updated') }}</p>

      <h2 class="text-lg font-bold text-amber-300 mt-7 mb-2.5">{{ $t('privacy.s1.title') }}</h2>
      <p class="text-[#d6b87a] leading-relaxed text-sm">{{ $t('privacy.s1.p') }}</p>

      <h2 class="text-lg font-bold text-amber-300 mt-7 mb-2.5">{{ $t('privacy.s2.title') }}</h2>
      <p class="text-[#d6b87a] leading-relaxed text-sm">{{ $t('privacy.s2.intro') }}</p>
      <ul class="pl-5 my-2">
        <li
          v-for="item in $tm('privacy.s2.items')"
          :key="String(item)"
          class="text-[#d6b87a] leading-relaxed text-sm"
        >
          {{ item }}
        </li>
      </ul>

      <h2 class="text-lg font-bold text-amber-300 mt-7 mb-2.5">{{ $t('privacy.s3.title') }}</h2>
      <p class="text-[#d6b87a] leading-relaxed text-sm">{{ $t('privacy.s3.p') }}</p>

      <h2 class="text-lg font-bold text-amber-300 mt-7 mb-2.5">{{ $t('privacy.s4.title') }}</h2>
      <p class="text-[#d6b87a] leading-relaxed text-sm">{{ $t('privacy.s4.intro') }}</p>
      <ul class="pl-5 my-2">
        <li class="text-[#d6b87a] leading-relaxed text-sm">
          <strong class="text-[#f5e6c8]">Supabase</strong> — {{ $t('privacy.s4.supabaseDesc') }}
          <a
            href="https://supabase.com/privacy"
            target="_blank"
            rel="noopener"
            class="text-amber-500"
            >{{ $t('privacy.s4.privacyPolicy') }}</a
          >.
        </li>
        <li class="text-[#d6b87a] leading-relaxed text-sm">
          <strong class="text-[#f5e6c8]">Vercel</strong> — {{ $t('privacy.s4.vercelDesc') }}
          <a
            href="https://vercel.com/legal/privacy-policy"
            target="_blank"
            rel="noopener"
            class="text-amber-500"
            >{{ $t('privacy.s4.privacyPolicy') }}</a
          >.
        </li>
        <li class="text-[#d6b87a] leading-relaxed text-sm">
          <strong class="text-[#f5e6c8]">Google AdSense / Ad Manager</strong> —
          {{ $t('privacy.s4.googleDesc') }}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener"
            class="text-amber-500"
            >{{ $t('privacy.s4.adSettings') }}</a
          >.
        </li>
      </ul>

      <h2 class="text-lg font-bold text-amber-300 mt-7 mb-2.5">{{ $t('privacy.s5.title') }}</h2>
      <p class="text-[#d6b87a] leading-relaxed text-sm">{{ $t('privacy.s5.p') }}</p>

      <h2 class="text-lg font-bold text-amber-300 mt-7 mb-2.5">{{ $t('privacy.s6.title') }}</h2>
      <p class="text-[#d6b87a] leading-relaxed text-sm">{{ $t('privacy.s6.p') }}</p>

      <h2 class="text-lg font-bold text-amber-300 mt-7 mb-2.5">{{ $t('privacy.s7.title') }}</h2>
      <p class="text-[#d6b87a] leading-relaxed text-sm">{{ $t('privacy.s7.p') }}</p>

      <h2 class="text-lg font-bold text-amber-300 mt-7 mb-2.5">{{ $t('privacy.s8.title') }}</h2>
      <p class="text-[#d6b87a] leading-relaxed text-sm">
        {{ $t('privacy.s8.p') }}
        <a href="mailto:contact@satoshi-fighters.com" class="text-amber-500"
          >contact@satoshi-fighters.com</a
        >.
      </p>

      <h2 class="text-lg font-bold text-amber-300 mt-7 mb-2.5">{{ $t('privacy.s9.title') }}</h2>
      <p class="text-[#d6b87a] leading-relaxed text-sm">{{ $t('privacy.s9.p') }}</p>

      <h2 class="text-lg font-bold text-amber-300 mt-7 mb-2.5">{{ $t('privacy.s10.title') }}</h2>
      <p class="text-[#d6b87a] leading-relaxed text-sm">
        {{ $t('privacy.s10.p') }}
        <a href="mailto:contact@satoshi-fighters.com" class="text-amber-500"
          >contact@satoshi-fighters.com</a
        >.
      </p>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import PublicNav from '@/components/PublicNav.vue'
export default defineComponent({
  name: 'Privacy',
  components: { PublicNav },
})
</script>
