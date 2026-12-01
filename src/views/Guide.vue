<template>
  <div class="bg-[#0a0500] text-[#f5e6c8] min-h-screen">
    <PublicNav />
    <div class="max-w-[860px] mx-auto py-10 px-6">
      <h1 class="text-[clamp(1.8rem,4vw,2.8rem)] font-black text-amber-500 mb-3">
        {{ $t('guide.title') }}
      </h1>
      <p class="text-base text-amber-300 leading-relaxed mb-8 border-l-3 border-amber-500 pl-4">
        {{ $t('guide.lead') }}
      </p>

      <nav class="bg-[#1a0f00] border border-[#3d2600] rounded-xl p-5 mb-12">
        <h3 class="text-amber-300 text-xs uppercase tracking-widest mb-2.5">
          {{ $t('guide.toc.heading') }}
        </h3>
        <ol class="m-0 pl-5">
          <li v-for="(item, i) in $tm('guide.toc.items')" :key="i" class="mb-1">
            <a
              :href="
                (
                  [
                    '#getting-started',
                    '#classes',
                    '#combat',
                    '#economy',
                    '#bank',
                    '#stamina',
                    '#tips',
                  ] as string[]
                )[i as number]
              "
              class="text-amber-500 no-underline text-sm hover:underline"
              >{{ item }}</a
            >
          </li>
        </ol>
      </nav>

      <section class="mb-14" id="getting-started">
        <h2 class="text-2xl font-extrabold text-amber-500 mb-4 pb-2 border-b border-[#3d2600]">
          {{ $t('guide.s1.title') }}
        </h2>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('guide.s1.intro') }}</p>
        <ol class="pl-5 flex flex-col gap-2.5">
          <li
            v-for="(step, i) in $tm('guide.s1.steps')"
            :key="i"
            class="text-[#d6b87a] leading-relaxed text-sm"
          >
            {{ step }}
          </li>
        </ol>
      </section>

      <section class="mb-14" id="classes">
        <h2 class="text-2xl font-extrabold text-amber-500 mb-4 pb-2 border-b border-[#3d2600]">
          {{ $t('guide.s2.title') }}
        </h2>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('guide.s2.intro') }}</p>
        <div class="flex flex-col gap-6 mt-5">
          <div
            v-for="cls in classGuideData"
            :key="cls.key"
            class="flex gap-5 bg-[#1a0f00] border border-[#3d2600] rounded-xl p-5 items-start max-sm:flex-col max-sm:items-center max-sm:text-center"
          >
            <img
              :src="cls.svg"
              :alt="$t('landing.classes.' + cls.key + '.name')"
              class="w-16 h-16 object-contain shrink-0 drop-shadow-[0_0_6px_#f59e0b66]"
            />
            <div class="flex-1">
              <h3 class="mt-0 text-lg text-amber-300">
                {{ cls.icon }} {{ $t('landing.classes.' + cls.key + '.name') }}
              </h3>
              <div class="flex flex-wrap gap-1.5 mb-2.5 max-sm:justify-center">
                <span
                  v-for="b in $tm('landing.classes.' + cls.key + '.bonuses')"
                  :key="String(b)"
                  :class="
                    String(b).startsWith('-')
                      ? 'bg-[#7f1d1d44] text-red-300 border-[#991b1b]'
                      : 'bg-[#14532d44] text-green-300 border-[#166534]'
                  "
                  class="text-xs font-semibold px-2 py-0.5 rounded border"
                  >{{ b }}</span
                >
              </div>
              <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">
                {{ $t('guide.s2.' + cls.key + '.p1') }}
              </p>
              <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">
                <strong class="text-[#f5e6c8]">{{ $t('guide.s2.bestFor') }}</strong>
                {{ $t('guide.s2.' + cls.key + '.p2') }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section class="mb-14" id="combat">
        <h2 class="text-2xl font-extrabold text-amber-500 mb-4 pb-2 border-b border-[#3d2600]">
          {{ $t('guide.s3.title') }}
        </h2>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('guide.s3.intro') }}</p>
        <h3 class="text-base font-bold text-amber-300 mt-5 mb-2">{{ $t('guide.s3.h3_1') }}</h3>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('guide.s3.p1') }}</p>
        <ul class="flex flex-col gap-2.5 list-none p-0">
          <li
            v-for="(item, i) in $tm('guide.s3.items1')"
            :key="i"
            class="text-[#d6b87a] leading-relaxed text-sm pl-3.5 border-l-2 border-[#f59e0b44]"
          >
            {{ item }}
          </li>
        </ul>
        <h3 class="text-base font-bold text-amber-300 mt-5 mb-2">{{ $t('guide.s3.h3_2') }}</h3>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('guide.s3.p2') }}</p>
        <h3 class="text-base font-bold text-amber-300 mt-5 mb-2">{{ $t('guide.s3.h3_3') }}</h3>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('guide.s3.p3') }}</p>
        <h3 class="text-base font-bold text-amber-300 mt-5 mb-2">{{ $t('guide.s3.h3_4') }}</h3>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('guide.s3.p4') }}</p>
      </section>

      <section class="mb-14" id="economy">
        <h2 class="text-2xl font-extrabold text-amber-500 mb-4 pb-2 border-b border-[#3d2600]">
          {{ $t('guide.s4.title') }}
        </h2>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('guide.s4.intro') }}</p>
        <ul class="flex flex-col gap-2.5 list-none p-0">
          <li
            v-for="(item, i) in $tm('guide.s4.items')"
            :key="i"
            class="text-[#d6b87a] leading-relaxed text-sm pl-3.5 border-l-2 border-[#f59e0b44]"
          >
            {{ item }}
          </li>
        </ul>
      </section>

      <section class="mb-14" id="bank">
        <h2 class="text-2xl font-extrabold text-amber-500 mb-4 pb-2 border-b border-[#3d2600]">
          {{ $t('guide.s5.title') }}
        </h2>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('guide.s5.p1') }}</p>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('guide.s5.p2') }}</p>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('guide.s5.p3') }}</p>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('guide.s5.p4') }}</p>
      </section>

      <section class="mb-14" id="stamina">
        <h2 class="text-2xl font-extrabold text-amber-500 mb-4 pb-2 border-b border-[#3d2600]">
          {{ $t('guide.s6.title') }}
        </h2>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('guide.s6.intro') }}</p>
        <h3 class="text-base font-bold text-amber-300 mt-5 mb-2">{{ $t('guide.s6.h3_1') }}</h3>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('guide.s6.p1') }}</p>
        <h3 class="text-base font-bold text-amber-300 mt-5 mb-2">{{ $t('guide.s6.h3_2') }}</h3>
        <p class="text-[#d6b87a] leading-relaxed text-sm mb-3">{{ $t('guide.s6.p2') }}</p>
        <p
          class="bg-[#1a0f00] border-l-3 border-amber-500 py-3 px-4 rounded-r-lg text-[#d6b87a] text-sm mt-2"
        >
          {{ $t('guide.s6.tip') }}
        </p>
      </section>

      <section class="mb-14" id="tips">
        <h2 class="text-2xl font-extrabold text-amber-500 mb-4 pb-2 border-b border-[#3d2600]">
          {{ $t('guide.s7.title') }}
        </h2>
        <ul class="flex flex-col gap-2.5 list-none p-0">
          <li
            v-for="(item, i) in $tm('guide.s7.items')"
            :key="i"
            class="text-[#d6b87a] leading-relaxed text-sm pl-3.5 border-l-2 border-[#f59e0b44]"
          >
            {{ item }}
          </li>
        </ul>
      </section>

      <!-- ── AdSense banner ─────────────────────────────────────── -->
      <AdSenseBanner />

      <div class="mt-12 p-8 bg-[#1a0f00] border border-[#3d2600] rounded-xl text-center">
        <p class="text-amber-300 mb-4 text-lg">{{ $t('guide.cta.text') }}</p>
        <router-link
          :to="{ name: 'Login' }"
          class="inline-block bg-amber-600 hover:bg-amber-700 active:bg-amber-800 text-gray-700 font-bold text-lg px-10 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer select-none"
        >
          {{ $t('guide.cta.btn') }}
        </router-link>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import PublicNav from '@/components/PublicNav.vue'
import AdSenseBanner from '@/components/AdSenseBanner.vue'
import warriorSvg from '@/assets/svg/warrior.svg'
import paladinSvg from '@/assets/svg/paladin.svg'
import merchantSvg from '@/assets/svg/merchand.svg'
import guardianSvg from '@/assets/svg/guardian.svg'
import berserkerSvg from '@/assets/svg/berserker.svg'
import thiefSvg from '@/assets/svg/thief.svg'

export default defineComponent({
  name: 'Guide',
  components: { PublicNav, AdSenseBanner },
  setup() {
    const classGuideData = [
      { key: 'warrior', svg: warriorSvg, icon: '⚔️' },
      { key: 'paladin', svg: paladinSvg, icon: '🛡️' },
      { key: 'merchant', svg: merchantSvg, icon: '💰' },
      { key: 'guardian', svg: guardianSvg, icon: '🏰' },
      { key: 'berserker', svg: berserkerSvg, icon: '💥' },
      { key: 'thief', svg: thiefSvg, icon: '🗡️' },
    ]
    return { classGuideData }
  },
})
</script>
