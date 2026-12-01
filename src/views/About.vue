<template>
  <div class="bg-[#0a0500] text-[#f5e6c8] min-h-screen">
    <PublicNav />
    <div class="max-w-[800px] mx-auto py-10 px-6">
      <h1 class="text-[clamp(1.8rem,4vw,2.8rem)] font-black text-amber-500 mb-3">
        {{ $t('about.title') }}
      </h1>
      <p class="text-lg text-amber-300 leading-relaxed mb-10 border-l-3 border-amber-500 pl-4">
        {{ $t('about.lead') }}
      </p>

      <section class="mb-10">
        <h2 class="text-xl font-bold text-amber-300 mb-3 pb-1.5 border-b border-[#3d2600]">
          {{ $t('about.s1.title') }}
        </h2>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('about.s1.p1') }}</p>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('about.s1.p2') }}</p>
      </section>

      <section class="mb-10">
        <h2 class="text-xl font-bold text-amber-300 mb-3 pb-1.5 border-b border-[#3d2600]">
          {{ $t('about.s2.title') }}
        </h2>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('about.s2.p1') }}</p>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('about.s2.p2') }}</p>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('about.s2.p3') }}</p>
      </section>

      <section class="mb-10">
        <h2 class="text-xl font-bold text-amber-300 mb-3 pb-1.5 border-b border-[#3d2600]">
          {{ $t('about.s3.title') }}
        </h2>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('about.s3.p1') }}</p>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('about.s3.p2') }}</p>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('about.s3.p3') }}</p>
      </section>

      <section class="mb-10">
        <h2 class="text-xl font-bold text-amber-300 mb-3 pb-1.5 border-b border-[#3d2600]">
          {{ $t('about.s4.title') }}
        </h2>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('about.s4.p1') }}</p>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('about.s4.p2') }}</p>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('about.s4.p3') }}</p>
      </section>

      <section class="mb-10">
        <h2 class="text-xl font-bold text-amber-300 mb-3 pb-1.5 border-b border-[#3d2600]">
          {{ $t('about.s5.title') }}
        </h2>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('about.s5.p1') }}</p>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('about.s5.p2') }}</p>
      </section>

      <section class="mb-10">
        <h2 class="text-xl font-bold text-amber-300 mb-3 pb-1.5 border-b border-[#3d2600]">
          {{ $t('about.s6.title') }}
        </h2>
        <ul class="flex flex-col gap-3 list-none p-0">
          <li class="text-[#d6b87a] leading-relaxed text-sm pl-4 border-l-2 border-[#f59e0b44]">
            <strong class="text-[#f5e6c8]">{{ $t('about.s6.item1Label') }}</strong>
            {{ $t('about.s6.item1Text') }}
          </li>
          <li class="text-[#d6b87a] leading-relaxed text-sm pl-4 border-l-2 border-[#f59e0b44]">
            <strong class="text-[#f5e6c8]">{{ $t('about.s6.item2Label') }}</strong>
            {{ $t('about.s6.item2Text') }}
          </li>
          <li class="text-[#d6b87a] leading-relaxed text-sm pl-4 border-l-2 border-[#f59e0b44]">
            <strong class="text-[#f5e6c8]">{{ $t('about.s6.item3Label') }}</strong>
            {{ $t('about.s6.item3p1') }}
            <router-link :to="{ name: 'Privacy' }" class="text-amber-500 no-underline">{{
              $t('about.s6.item3Link')
            }}</router-link>
            {{ $t('about.s6.item3p2') }}
          </li>
          <li class="text-[#d6b87a] leading-relaxed text-sm pl-4 border-l-2 border-[#f59e0b44]">
            <strong class="text-[#f5e6c8]">{{ $t('about.s6.item4Label') }}</strong>
            {{ $t('about.s6.item4Text') }}
          </li>
          <li class="text-[#d6b87a] leading-relaxed text-sm pl-4 border-l-2 border-[#f59e0b44]">
            <strong class="text-[#f5e6c8]">{{ $t('about.s6.item5Label') }}</strong>
            {{ $t('about.s6.item5Text') }}
            <a href="mailto:contact@satoshi-fighters.com" class="text-amber-500 no-underline"
              >contact@satoshi-fighters.com</a
            >.
          </li>
        </ul>
      </section>

      <div class="mt-12 p-8 bg-[#1a0f00] border border-[#3d2600] rounded-xl text-center">
        <p class="text-amber-300 mb-4 text-lg">{{ $t('about.cta.text') }}</p>
        <router-link
          :to="{ name: 'Signup' }"
          class="inline-block bg-amber-600 hover:bg-amber-700 active:bg-amber-800 text-gray-700 font-bold text-lg px-10 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer select-none"
        >
          {{ $t('about.cta.btn') }}
        </router-link>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import PublicNav from '@/components/PublicNav.vue'
export default defineComponent({
  name: 'About',
  components: { PublicNav },
})
</script>
