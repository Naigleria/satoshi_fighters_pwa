<template>
  <div class="bg-[#0a0500] text-[#f5e6c8] min-h-screen">
    <PublicNav />
    <div class="max-w-[760px] mx-auto py-10 px-6">
      <h1 class="text-3xl font-extrabold text-amber-500 mb-1">{{ $t('terms.title') }}</h1>
      <p class="text-[#a8895a] text-sm mb-8">{{ $t('terms.updated') }}</p>

      <h2 class="text-lg font-bold text-amber-300 mt-7 mb-2.5">{{ $t('terms.s1.title') }}</h2>
      <p class="text-[#d6b87a] leading-relaxed text-sm">{{ $t('terms.s1.p') }}</p>

      <h2 class="text-lg font-bold text-amber-300 mt-7 mb-2.5">{{ $t('terms.s2.title') }}</h2>
      <p class="text-[#d6b87a] leading-relaxed text-sm">{{ $t('terms.s2.p') }}</p>

      <h2 class="text-lg font-bold text-amber-300 mt-7 mb-2.5">{{ $t('terms.s3.title') }}</h2>
      <p class="text-[#d6b87a] leading-relaxed text-sm">
        {{ $t('terms.s3.p1a') }} <strong class="text-[#f5e6c8]">Bitcoin Lightning Network</strong
        >{{ $t('terms.s3.p1b') }}
      </p>
      <p class="text-[#d6b87a] leading-relaxed text-sm">{{ $t('terms.s3.p2') }}</p>

      <h2 class="text-lg font-bold text-amber-300 mt-7 mb-2.5">{{ $t('terms.s4.title') }}</h2>
      <p class="text-[#d6b87a] leading-relaxed text-sm">{{ $t('terms.s4.intro') }}</p>
      <ul class="pl-5 my-2">
        <li
          v-for="item in $tm('terms.s4.items')"
          :key="String(item)"
          class="text-[#d6b87a] leading-relaxed text-sm"
        >
          {{ item }}
        </li>
      </ul>

      <h2 class="text-lg font-bold text-amber-300 mt-7 mb-2.5">{{ $t('terms.s5.title') }}</h2>
      <p class="text-[#d6b87a] leading-relaxed text-sm">{{ $t('terms.s5.intro') }}</p>
      <ul class="pl-5 my-2">
        <li
          v-for="item in $tm('terms.s5.items')"
          :key="String(item)"
          class="text-[#d6b87a] leading-relaxed text-sm"
        >
          {{ item }}
        </li>
      </ul>

      <h2 class="text-lg font-bold text-amber-300 mt-7 mb-2.5">{{ $t('terms.s6.title') }}</h2>
      <p class="text-[#d6b87a] leading-relaxed text-sm">{{ $t('terms.s6.p') }}</p>

      <h2 class="text-lg font-bold text-amber-300 mt-7 mb-2.5">{{ $t('terms.s7.title') }}</h2>
      <p class="text-[#d6b87a] leading-relaxed text-sm">{{ $t('terms.s7.p') }}</p>

      <h2 class="text-lg font-bold text-amber-300 mt-7 mb-2.5">{{ $t('terms.s8.title') }}</h2>
      <p class="text-[#d6b87a] leading-relaxed text-sm">{{ $t('terms.s8.p') }}</p>

      <h2 class="text-lg font-bold text-amber-300 mt-7 mb-2.5">{{ $t('terms.s9.title') }}</h2>
      <p class="text-[#d6b87a] leading-relaxed text-sm">{{ $t('terms.s9.p') }}</p>

      <h2 class="text-lg font-bold text-amber-300 mt-7 mb-2.5">{{ $t('terms.s10.title') }}</h2>
      <p class="text-[#d6b87a] leading-relaxed text-sm">{{ $t('terms.s10.p') }}</p>

      <h2 class="text-lg font-bold text-amber-300 mt-7 mb-2.5">{{ $t('terms.s11.title') }}</h2>
      <p class="text-[#d6b87a] leading-relaxed text-sm">{{ $t('terms.s11.p') }}</p>

      <h2 class="text-lg font-bold text-amber-300 mt-7 mb-2.5">{{ $t('terms.s12.title') }}</h2>
      <p class="text-[#d6b87a] leading-relaxed text-sm">
        {{ $t('terms.s12.p') }}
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
  name: 'Terms',
  components: { PublicNav },
})
</script>
