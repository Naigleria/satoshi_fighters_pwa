<template>
  <div class="bg-[#0a0500] text-[#f5e6c8] min-h-screen">
    <PublicNav />
    <div class="max-w-[900px] mx-auto py-10 px-4">
      <!-- Hero Banner -->
      <div class="border border-amber-500 rounded-xl p-6 sm:p-8 mb-8 bg-[#0d0700] text-center">
        <h1 class="text-[clamp(1.6rem,4vw,2.6rem)] font-black text-amber-500 mb-2">
          {{ $t('arenaPreview.title') }}
        </h1>
        <p class="text-amber-300 text-base leading-relaxed mb-5 max-w-xl mx-auto">
          {{ $t('arenaPreview.subtitle') }}
        </p>
        <router-link
          :to="{ name: 'Signup' }"
          class="inline-block bg-amber-500 text-black font-black text-base px-8 py-3 rounded-lg no-underline hover:bg-amber-400 transition-colors"
        >
          {{ $t('arenaPreview.ctaBtn') }}
        </router-link>
      </div>

      <!-- Leaderboard -->
      <section class="mb-8">
        <h2 class="text-xl font-bold text-amber-300 mb-3">
          🏆 {{ $t('arenaPreview.leaderboardTitle') }}
        </h2>
        <p class="text-[#a8895a] text-sm mb-4">{{ $t('arenaPreview.leaderboardDesc') }}</p>
        <div class="border-2 border-amber-900 rounded-lg overflow-hidden">
          <table class="w-full text-sm">
            <thead>
              <tr class="bg-[#1a0f00] border-b-2 border-amber-900">
                <th class="text-left text-amber-300 font-bold px-4 py-3 w-8">#</th>
                <th class="text-left text-amber-300 font-bold px-4 py-3">
                  {{ $t('arenaPreview.colName') }}
                </th>
                <th class="text-center text-amber-300 font-bold px-3 py-3">
                  {{ $t('arenaPreview.colClass') }}
                </th>
                <th class="text-center text-amber-300 font-bold px-3 py-3">
                  {{ $t('arenaPreview.colLevel') }}
                </th>
                <th class="text-center text-amber-300 font-bold px-3 py-3">
                  {{ $t('arenaPreview.colWins') }}
                </th>
                <th class="text-right text-amber-300 font-bold px-4 py-3">
                  {{ $t('arenaPreview.colSatoshi') }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(fighter, i) in leaderboard"
                :key="i"
                class="border-b border-[#3d2600] hover:bg-[#150a00] transition-colors"
              >
                <td class="px-4 py-3 text-[#a8895a] font-bold">{{ i + 1 }}</td>
                <td class="px-4 py-3 text-[#f5e6c8] font-semibold">{{ fighter.name }}</td>
                <td class="px-3 py-3 text-center">
                  <span
                    class="text-xs font-bold px-2 py-0.5 rounded-full"
                    :class="fighter.classColor"
                    >{{ fighter.class }}</span
                  >
                </td>
                <td class="px-3 py-3 text-center text-amber-300 font-bold">{{ fighter.level }}</td>
                <td class="px-3 py-3 text-center text-green-400 font-semibold">
                  {{ fighter.wins }}
                </td>
                <td class="px-4 py-3 text-right text-amber-400 font-bold">
                  {{ fighter.satoshi.toLocaleString() }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Arena Preview -->
      <section class="mb-8">
        <h2 class="text-xl font-bold text-amber-300 mb-3">
          ⚔️ {{ $t('arenaPreview.arenaTitle') }}
        </h2>
        <p class="text-[#a8895a] text-sm mb-4">{{ $t('arenaPreview.arenaDesc') }}</p>
        <div class="border-2 border-amber-900 rounded-lg overflow-hidden">
          <table class="w-full text-sm table-fixed">
            <thead>
              <tr class="bg-[#1a0f00] border-b-2 border-amber-900">
                <th class="text-left text-amber-300 font-bold px-4 py-3 w-5/12">
                  {{ $t('arenaPreview.colName') }}
                </th>
                <th class="text-center text-amber-300 font-bold px-3 py-3 w-2/12">ATK / DEF</th>
                <th class="text-center text-amber-300 font-bold px-3 py-3 w-2/12">
                  {{ $t('arenaPreview.colWinChance') }}
                </th>
                <th class="text-center text-amber-300 font-bold px-3 py-3 w-2/12">
                  {{ $t('arenaPreview.colReward') }}
                </th>
                <th class="text-center text-amber-300 font-bold px-3 py-3 w-1/12">
                  {{ $t('arenaPreview.colAction') }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(opp, i) in opponents" :key="i" class="border-b border-[#3d2600]">
                <td class="px-4 py-3">
                  <div class="flex items-center gap-2">
                    <img :src="getImagePath(opp.svg)" class="h-5 w-5" :alt="opp.class" />
                    <div>
                      <div class="text-blue-400 text-xs font-bold">{{ opp.name }}</div>
                      <div class="text-[#a8895a] text-xs">(Level {{ opp.level }})</div>
                    </div>
                  </div>
                </td>
                <td class="px-3 py-3 text-center text-[#f5e6c8] text-xs font-bold">
                  {{ opp.atk }} / {{ opp.def }}
                </td>
                <td
                  class="px-3 py-3 text-center text-xs font-bold"
                  :class="
                    opp.winChance >= 60
                      ? 'text-green-400'
                      : opp.winChance >= 40
                        ? 'text-yellow-400'
                        : 'text-red-400'
                  "
                >
                  {{ opp.winChance }}%
                </td>
                <td class="px-3 py-3 text-center text-green-400 text-xs font-bold">
                  {{ opp.reward }}
                </td>
                <td class="px-3 py-3 text-center">
                  <router-link
                    :to="{ name: 'Signup' }"
                    class="inline-block bg-amber-500 text-black font-bold text-xs px-3 py-1.5 rounded no-underline hover:bg-amber-400 transition-colors"
                  >
                    {{ $t('arenaPreview.fightBtn') }}
                  </router-link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- How it works -->
      <section class="mb-8">
        <h2 class="text-xl font-bold text-amber-300 mb-4 pb-1.5 border-b border-[#3d2600]">
          {{ $t('arenaPreview.howTitle') }}
        </h2>
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div
            v-for="(step, i) in steps"
            :key="i"
            class="border border-[#3d2600] rounded-xl p-5 bg-[#0d0700]"
          >
            <div class="text-2xl mb-2">{{ ['1️⃣', '2️⃣', '3️⃣'][i] }}</div>
            <h3 class="text-amber-300 font-bold text-sm mb-1">{{ step.title }}</h3>
            <p class="text-[#d6b87a] text-xs leading-relaxed">{{ step.desc }}</p>
          </div>
        </div>
      </section>

      <!-- Classes -->
      <section class="mb-8">
        <h2 class="text-xl font-bold text-amber-300 mb-4 pb-1.5 border-b border-[#3d2600]">
          {{ $t('arenaPreview.classesTitle') }}
        </h2>
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div
            v-for="cls in classes"
            :key="cls.key"
            class="border border-[#3d2600] rounded-xl p-4 bg-[#0d0700] flex items-center gap-3"
          >
            <img :src="getImagePath(cls.svg)" class="h-8 w-8" :alt="cls.key" />
            <div>
              <div class="text-amber-300 font-bold text-sm">
                {{ $t(`landing.classes.${cls.key}.name`) }}
              </div>
              <div class="text-[#a8895a] text-xs leading-tight mt-0.5">
                {{ ($tm(`landing.classes.${cls.key}.bonuses`) as string[])[0] }}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Bottom CTA -->
      <div class="text-center py-10 border border-amber-500 rounded-xl bg-[#0d0700]">
        <h2 class="text-2xl font-black text-amber-500 mb-3">
          {{ $t('arenaPreview.bottomCtaTitle') }}
        </h2>
        <p class="text-amber-300 text-sm mb-5">{{ $t('arenaPreview.bottomCtaDesc') }}</p>
        <router-link
          :to="{ name: 'Signup' }"
          class="inline-block bg-amber-500 text-black font-black text-base px-10 py-3 rounded-lg no-underline hover:bg-amber-400 transition-colors"
        >
          {{ $t('arenaPreview.ctaBtn') }}
        </router-link>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import PublicNav from '@/components/PublicNav.vue'

export default defineComponent({
  name: 'ArenaPreview',
  components: { PublicNav },
  computed: {
    steps(): { title: string; desc: string }[] {
      return this.$tm('arenaPreview.steps') as { title: string; desc: string }[]
    },
  },
  data() {
    return {
      leaderboard: [
        {
          name: 'ShadowThief',
          class: 'Thief',
          classColor: 'bg-purple-900 text-purple-300',
          level: 24,
          wins: 312,
          satoshi: 48200,
        },
        {
          name: 'IronWall',
          class: 'Guardian',
          classColor: 'bg-blue-900 text-blue-300',
          level: 19,
          wins: 278,
          satoshi: 37800,
        },
        {
          name: 'GoldHunter',
          class: 'Merchant',
          classColor: 'bg-amber-900 text-amber-300',
          level: 21,
          wins: 261,
          satoshi: 35400,
        },
        {
          name: 'RageKing',
          class: 'Berserker',
          classColor: 'bg-red-900 text-red-300',
          level: 18,
          wins: 245,
          satoshi: 31200,
        },
        {
          name: 'LightBringer',
          class: 'Paladin',
          classColor: 'bg-yellow-900 text-yellow-300',
          level: 22,
          wins: 230,
          satoshi: 28900,
        },
        {
          name: 'BladeRunner',
          class: 'Warrior',
          classColor: 'bg-green-900 text-green-300',
          level: 17,
          wins: 218,
          satoshi: 24700,
        },
        {
          name: 'CryptoKnight',
          class: 'Warrior',
          classColor: 'bg-green-900 text-green-300',
          level: 15,
          wins: 195,
          satoshi: 21300,
        },
        {
          name: 'VaultMaster',
          class: 'Guardian',
          classColor: 'bg-blue-900 text-blue-300',
          level: 14,
          wins: 180,
          satoshi: 18600,
        },
        {
          name: 'SatoshiLord',
          class: 'Merchant',
          classColor: 'bg-amber-900 text-amber-300',
          level: 16,
          wins: 167,
          satoshi: 16200,
        },
        {
          name: 'BerserkerX',
          class: 'Berserker',
          classColor: 'bg-red-900 text-red-300',
          level: 13,
          wins: 152,
          satoshi: 13800,
        },
      ],
      opponents: [
        {
          name: 'ShadowThief',
          class: 'Thief',
          svg: 'thief.svg',
          level: 24,
          atk: 320,
          def: 30,
          winChance: 78,
          reward: 480,
        },
        {
          name: 'GoldHunter',
          class: 'Merchant',
          svg: 'merchand.svg',
          level: 21,
          atk: 210,
          def: 110,
          winChance: 63,
          reward: 380,
        },
        {
          name: 'BladeRunner',
          class: 'Warrior',
          svg: 'warrior.svg',
          level: 17,
          atk: 175,
          def: 90,
          winChance: 55,
          reward: 290,
        },
        {
          name: 'LightBringer',
          class: 'Paladin',
          svg: 'paladin.svg',
          level: 22,
          atk: 95,
          def: 280,
          winChance: 31,
          reward: 410,
        },
        {
          name: 'IronWall',
          class: 'Guardian',
          svg: 'guardian.svg',
          level: 19,
          atk: 60,
          def: 420,
          winChance: 14,
          reward: 340,
        },
      ],
      classes: [
        { key: 'warrior', svg: 'warrior.svg' },
        { key: 'paladin', svg: 'paladin.svg' },
        { key: 'merchant', svg: 'merchand.svg' },
        { key: 'guardian', svg: 'guardian.svg' },
        { key: 'berserker', svg: 'berserker.svg' },
        { key: 'thief', svg: 'thief.svg' },
      ],
    }
  },
  methods: {
    getImagePath(filename: string): string {
      return new URL(`../assets/svg/${filename}`, import.meta.url).href
    },
  },
})
</script>
