<template>
  <div class="bg-[#0a0500] text-[#f5e6c8] min-h-screen font-sans">
    <!-- ── Public navigation ────────────────────────────────────── -->
    <PublicNav />
    <!-- ── Hero ──────────────────────────────────────────────────── -->

    <section
      class="min-h-screen flex items-center justify-center text-center px-6 py-16 bg-[radial-gradient(ellipse_at_center,#2a1500_0%,#0a0500_70%)]"
    >
      <div>
        <h1 class="text-5xl sm:text-6xl lg:text-7xl font-black text-amber-500 mb-4">
          {{ $t('landing.hero.title') }}
        </h1>
        <p class="text-lg sm:text-xl text-amber-300 mb-5">{{ $t('landing.hero.subtitle') }}</p>
        <p class="max-w-[600px] mx-auto mb-9 text-[#d6b87a] leading-relaxed">
          {{ $t('landing.hero.desc') }}
        </p>

        <div class="flex gap-4 justify-center flex-wrap">
          <router-link
            :to="{ name: 'Login' }"
            class="inline-block bg-amber-600 hover:bg-amber-700 active:bg-amber-800 text-gray-700 font-bold text-lg px-10 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer select-none"
          >
            {{ $t('landing.hero.playBtn') }}
          </router-link>
          <a
            href="#how-to-play"
            class="inline-block border-2 border-amber-500 text-amber-500 hover:bg-amber-500/10 font-bold text-base px-8 py-3 rounded-lg transition-all duration-200"
          >
            {{ $t('landing.hero.howToPlayBtn') }}
          </a>
        </div>

        <div
          class="flex justify-center gap-[clamp(8px,2vw,20px)] mt-[clamp(24px,4vw,40px)] flex-wrap"
        >
          <img
            :src="warriorSvg"
            alt="Warrior"
            class="w-[clamp(48px,8vw,96px)] h-[clamp(48px,8vw,96px)] object-contain drop-shadow-[0_0_8px_#f59e0b88] transition-all duration-200 hover:-translate-y-1.5 hover:scale-110 hover:drop-shadow-[0_0_14px_#f59e0bcc]"
          />
          <img
            :src="paladinSvg"
            alt="Paladin"
            class="w-[clamp(48px,8vw,96px)] h-[clamp(48px,8vw,96px)] object-contain drop-shadow-[0_0_8px_#f59e0b88] transition-all duration-200 hover:-translate-y-1.5 hover:scale-110 hover:drop-shadow-[0_0_14px_#f59e0bcc]"
          />
          <img
            :src="merchantSvg"
            alt="Merchant"
            class="w-[clamp(48px,8vw,96px)] h-[clamp(48px,8vw,96px)] object-contain drop-shadow-[0_0_8px_#f59e0b88] transition-all duration-200 hover:-translate-y-1.5 hover:scale-110 hover:drop-shadow-[0_0_14px_#f59e0bcc]"
          />
          <img
            :src="guardianSvg"
            alt="Guardian"
            class="w-[clamp(48px,8vw,96px)] h-[clamp(48px,8vw,96px)] object-contain drop-shadow-[0_0_8px_#f59e0b88] transition-all duration-200 hover:-translate-y-1.5 hover:scale-110 hover:drop-shadow-[0_0_14px_#f59e0bcc]"
          />
          <img
            :src="berserkerSvg"
            alt="Berserker"
            class="w-[clamp(48px,8vw,96px)] h-[clamp(48px,8vw,96px)] object-contain drop-shadow-[0_0_8px_#f59e0b88] transition-all duration-200 hover:-translate-y-1.5 hover:scale-110 hover:drop-shadow-[0_0_14px_#f59e0bcc]"
          />
          <img
            :src="thiefSvg"
            alt="Thief"
            class="w-[clamp(48px,8vw,96px)] h-[clamp(48px,8vw,96px)] object-contain drop-shadow-[0_0_8px_#f59e0b88] transition-all duration-200 hover:-translate-y-1.5 hover:scale-110 hover:drop-shadow-[0_0_14px_#f59e0bcc]"
          />
        </div>
      </div>
    </section>

    <!-- ── Stats bar ─────────────────────────────────────────────── -->
    <section class="bg-[#1a0f00] py-10 px-6">
      <div
        class="grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-6 max-w-[800px] mx-auto text-center"
      >
        <div v-if="publicStats.players > 0">
          <span class="block text-4xl font-extrabold text-amber-500"
            >{{ publicStats.players.toLocaleString() }}+</span
          >
          <span class="text-sm text-[#a8895a] uppercase tracking-wider">{{
            $t('landing.stats.registeredPlayers')
          }}</span>
        </div>
        <div v-if="publicStats.battles > 0">
          <span class="block text-4xl font-extrabold text-amber-500"
            >{{ publicStats.battles.toLocaleString() }}+</span
          >
          <span class="text-sm text-[#a8895a] uppercase tracking-wider">{{
            $t('landing.stats.battlesFought')
          }}</span>
        </div>
        <div>
          <span class="block text-4xl font-extrabold text-amber-500">6</span>
          <span class="text-sm text-[#a8895a] uppercase tracking-wider">{{
            $t('landing.stats.characterClasses')
          }}</span>
        </div>
        <div>
          <span class="block text-4xl font-extrabold text-amber-500">∞</span>
          <span class="text-sm text-[#a8895a] uppercase tracking-wider">{{
            $t('landing.stats.freeToPlay')
          }}</span>
        </div>
      </div>
    </section>

    <!-- ── Features ──────────────────────────────────────────────── -->
    <section class="py-[72px] px-6 max-w-[1000px] mx-auto" id="features">
      <h2 class="text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold text-amber-500 text-center mb-3">
        {{ $t('landing.features.title') }}
      </h2>
      <div class="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6 mt-10">
        <div
          class="bg-[#1a0f00] border border-[#3d2600] rounded-xl p-7"
          v-for="f in features"
          :key="f.title"
        >
          <span class="text-4xl block mb-3">
            <img v-if="f.iconImg" :src="f.iconImg" class="w-12 h-12 object-contain block" alt="" />
            <template v-else>{{ f.icon }}</template>
          </span>
          <h3 class="text-lg font-bold text-amber-300 mb-2">{{ f.title }}</h3>
          <p class="text-sm text-[#a8895a] leading-relaxed">{{ f.desc }}</p>
        </div>
      </div>
    </section>

    <!-- ── Classes ───────────────────────────────────────────────── -->
    <section class="py-[72px] px-6 max-w-[1000px] mx-auto" id="classes">
      <h2 class="text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold text-amber-500 text-center mb-3">
        {{ $t('landing.classes.title') }}
      </h2>
      <p class="text-center text-[#a8895a] mb-10">{{ $t('landing.classes.subtitle') }}</p>
      <div class="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-4 mt-10">
        <div
          class="bg-[#1a0f00] border border-[#3d2600] rounded-xl p-6 text-center"
          v-for="cls in classes"
          :key="cls.name"
        >
          <img :src="cls.svg" class="w-14 h-14 object-contain block mx-auto mb-3" :alt="cls.name" />
          <h3 class="text-base font-bold text-amber-300 mb-2">{{ cls.name }}</h3>
          <ul class="flex flex-col gap-1 list-none p-0 m-0">
            <li
              v-for="b in cls.bonuses"
              :key="b"
              :class="b.startsWith('-') ? 'text-red-300' : 'text-green-300'"
              class="text-[0.78rem] leading-snug"
            >
              {{ b }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- ── How to play ───────────────────────────────────────────── -->
    <section class="py-[72px] px-6 max-w-[1000px] mx-auto" id="how-to-play">
      <h2 class="text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold text-amber-500 text-center mb-3">
        {{ $t('landing.howToPlay.title') }}
      </h2>
      <div class="flex flex-col gap-6 mt-10 max-w-[640px] mx-auto">
        <div class="flex gap-5 items-start" v-for="(step, i) in steps" :key="i">
          <div
            class="w-[42px] h-[42px] rounded-full bg-amber-500 text-[#0a0500] flex items-center justify-center font-extrabold text-lg shrink-0"
          >
            {{ i + 1 }}
          </div>
          <div>
            <h3 class="text-base font-bold text-amber-300 mb-1">{{ step.title }}</h3>
            <p class="text-sm text-[#a8895a] leading-relaxed">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ── Leaderboard preview ───────────────────────────────────── -->
    <section class="py-[72px] px-6 max-w-[1000px] mx-auto" id="leaderboard">
      <h2 class="text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold text-amber-500 text-center mb-3">
        {{ $t('landing.leaderboard.title') }}
      </h2>
      <p class="text-center text-[#a8895a] mb-10">{{ $t('landing.leaderboard.subtitle') }}</p>
      <div class="max-w-[560px] mx-auto mt-10 flex flex-col gap-2" v-if="topPlayers.length">
        <div
          class="flex items-center gap-4 bg-[#1a0f00] border rounded-lg py-3 px-5"
          v-for="(player, i) in topPlayers"
          :key="player.id"
          :class="i < 3 ? 'border-[#f59e0b55]' : 'border-[#3d2600]'"
        >
          <span class="text-xl w-8">{{ ['🥇', '🥈', '🥉'][i] ?? `#${i + 1}` }}</span>
          <span class="flex-1 font-semibold text-[#f5e6c8]">{{
            player.username ?? $t('landing.leaderboard.defaultUsername')
          }}</span>
          <span class="text-[#a8895a] text-sm min-w-[80px]">{{
            player.character_class ?? '—'
          }}</span>
          <span class="text-amber-300 font-bold text-sm">Lv.{{ player.level ?? 1 }}</span>
        </div>
      </div>
      <div v-else class="text-center mt-8">
        <p class="text-[#a8895a] mb-5">{{ $t('landing.leaderboard.comingSoon') }}</p>
        <router-link
          :to="{ name: 'Signup' }"
          class="inline-block bg-amber-600 hover:bg-amber-700 active:bg-amber-800 text-gray-700 font-bold text-sm px-6 py-3 rounded-lg shadow"
        >
          {{ $t('landing.cta.btn') }}
        </router-link>
      </div>
    </section>

    <!-- ── AdSense banner ───────────────────────────────────────── -->
    <AdSenseBanner />

    <!-- ── FAQ ──────────────────────────────────────────────────── -->
    <section class="py-[72px] px-6 max-w-[1000px] mx-auto" id="faq">
      <h2 class="text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold text-amber-500 text-center mb-3">
        {{ $t('landing.faq.title') }}
      </h2>
      <v-expansion-panels variant="accordion" class="mt-10 bg-transparent">
        <v-expansion-panel
          v-for="faq in faqs"
          :key="faq.q"
          class="!bg-[#1a0f00] !border !border-[#3d2600] !rounded-lg !text-[#f5e6c8] !mb-2"
        >
          <v-expansion-panel-title class="!px-6 !py-4">
            {{ faq.q }}
          </v-expansion-panel-title>
          <v-expansion-panel-text class="!px-6 !py-4">
            {{ faq.a }}
          </v-expansion-panel-text>
        </v-expansion-panel>
      </v-expansion-panels>
    </section>

    <!-- ── CTA ──────────────────────────────────────────────────── -->
    <section
      class="text-center py-20 px-6 bg-[radial-gradient(ellipse_at_center,#2a1500_0%,#0a0500_70%)]"
    >
      <h2 class="text-[clamp(1.8rem,4vw,3rem)] font-extrabold text-amber-500 mb-3">
        {{ $t('landing.cta.title') }}
      </h2>
      <p class="text-[#a8895a] mb-8 text-base">{{ $t('landing.cta.sub') }}</p>
      <router-link
        :to="{ name: 'Login' }"
        class="inline-block bg-amber-600 hover:bg-amber-700 active:bg-amber-800 text-gray-700 font-bold text-lg px-10 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer select-none"
      >
        {{ $t('landing.cta.btn') }}
      </router-link>
    </section>

    <!-- ── Footer ───────────────────────────────────────────────── -->
    <footer class="bg-[#050200] py-10 px-6 text-center border-t border-[#2a1500]">
      <div class="flex flex-wrap gap-6 justify-center mb-4">
        <router-link
          :to="{ name: 'About' }"
          class="text-[#a8895a] no-underline text-sm hover:text-amber-300 transition-colors"
          >{{ $t('landing.footer.about') }}</router-link
        >
        <router-link
          :to="{ name: 'Guide' }"
          class="text-[#a8895a] no-underline text-sm hover:text-amber-300 transition-colors"
          >{{ $t('landing.footer.guide') }}</router-link
        >
        <router-link
          :to="{ name: 'Blog' }"
          class="text-[#a8895a] no-underline text-sm hover:text-amber-300 transition-colors"
          >{{ $t('landing.footer.blog') }}</router-link
        >
        <router-link
          :to="{ name: 'Privacy' }"
          class="text-[#a8895a] no-underline text-sm hover:text-amber-300 transition-colors"
          >{{ $t('landing.footer.privacy') }}</router-link
        >
        <router-link
          :to="{ name: 'Terms' }"
          class="text-[#a8895a] no-underline text-sm hover:text-amber-300 transition-colors"
          >{{ $t('landing.footer.terms') }}</router-link
        >
        <router-link
          :to="{ name: 'Contact' }"
          class="text-[#a8895a] no-underline text-sm hover:text-amber-300 transition-colors"
          >{{ $t('landing.footer.contact') }}</router-link
        >
        <router-link
          :to="{ name: 'Login' }"
          class="text-[#a8895a] no-underline text-sm hover:text-amber-300 transition-colors"
          >{{ $t('landing.footer.login') }}</router-link
        >
        <router-link
          :to="{ name: 'Signup' }"
          class="text-[#a8895a] no-underline text-sm hover:text-amber-300 transition-colors"
          >{{ $t('landing.footer.signup') }}</router-link
        >
      </div>
      <p class="text-[#5a4030] text-xs">
        {{ $t('landing.footer.copyright', { year: new Date().getFullYear() }) }}
      </p>
    </footer>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { getActiveClient } from '@/utils/supabase'
import PublicNav from '@/components/PublicNav.vue'
import AdSenseBanner from '@/components/AdSenseBanner.vue'
import warriorSvg from '@/assets/svg/warrior.svg'
import paladinSvg from '@/assets/svg/paladin.svg'
import merchantSvg from '@/assets/svg/merchand.svg'
import guardianSvg from '@/assets/svg/guardian.svg'
import berserkerSvg from '@/assets/svg/berserker.svg'
import thiefSvg from '@/assets/svg/thief.svg'

export default defineComponent({
  name: 'Landing',
  components: { PublicNav, AdSenseBanner },
  setup() {
    const { t, tm } = useI18n()
    const publicStats = ref({ players: 0, battles: 0 })
    const topPlayers = ref<
      {
        id: string
        username: string | null
        character_class: string | null
        level: number | null
      }[]
    >([])

    const features = computed(() => [
      {
        icon: '⚔️',
        title: t('landing.features.pvp.title'),
        desc: t('landing.features.pvp.desc'),
      },
      {
        icon: '₿',
        title: t('landing.features.bitcoin.title'),
        desc: t('landing.features.bitcoin.desc'),
      },
      {
        icon: '',
        iconImg: warriorSvg,
        title: t('landing.features.classes.title'),
        desc: t('landing.features.classes.desc'),
      },
      {
        icon: '⚡',
        title: t('landing.features.stamina.title'),
        desc: t('landing.features.stamina.desc'),
      },
      {
        icon: '🏦',
        title: t('landing.features.bank.title'),
        desc: t('landing.features.bank.desc'),
      },
      {
        icon: '🌐',
        title: t('landing.features.pwa.title'),
        desc: t('landing.features.pwa.desc'),
      },
    ])

    const classes = computed(() => [
      {
        svg: warriorSvg,
        name: t('landing.classes.warrior.name'),
        bonuses: tm('landing.classes.warrior.bonuses') as string[],
      },
      {
        svg: paladinSvg,
        name: t('landing.classes.paladin.name'),
        bonuses: tm('landing.classes.paladin.bonuses') as string[],
      },
      {
        svg: merchantSvg,
        name: t('landing.classes.merchant.name'),
        bonuses: tm('landing.classes.merchant.bonuses') as string[],
      },
      {
        svg: guardianSvg,
        name: t('landing.classes.guardian.name'),
        bonuses: tm('landing.classes.guardian.bonuses') as string[],
      },
      {
        svg: berserkerSvg,
        name: t('landing.classes.berserker.name'),
        bonuses: tm('landing.classes.berserker.bonuses') as string[],
      },
      {
        svg: thiefSvg,
        name: t('landing.classes.thief.name'),
        bonuses: tm('landing.classes.thief.bonuses') as string[],
      },
    ])

    const steps = computed(() => [
      { title: t('landing.howToPlay.step1.title'), desc: t('landing.howToPlay.step1.desc') },
      { title: t('landing.howToPlay.step2.title'), desc: t('landing.howToPlay.step2.desc') },
      { title: t('landing.howToPlay.step3.title'), desc: t('landing.howToPlay.step3.desc') },
      { title: t('landing.howToPlay.step4.title'), desc: t('landing.howToPlay.step4.desc') },
    ])

    const faqs = computed(() => tm('landing.faq.items') as Array<{ q: string; a: string }>)

    onMounted(async () => {
      try {
        const client = getActiveClient()

        // Load top players (public data, no auth required)
        const { data: players } = await client
          .from('character_profiles')
          .select('id, username, character_class, level')
          .order('level', { ascending: false })
          .limit(10)

        if (players) topPlayers.value = players

        // Player count
        const { count: playerCount } = await client
          .from('character_profiles')
          .select('id', { count: 'exact', head: true })

        if (playerCount) publicStats.value.players = playerCount
      } catch {
        // Silently fail — landing page works without live data
      }
    })

    return {
      publicStats,
      topPlayers,
      features,
      classes,
      steps,
      faqs,
      warriorSvg,
      paladinSvg,
      merchantSvg,
      guardianSvg,
      berserkerSvg,
      thiefSvg,
    }
  },
})
</script>
