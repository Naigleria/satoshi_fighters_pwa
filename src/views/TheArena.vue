<template>
  <v-app>
    <!-- <v-system-bar color="deep-purple darken-3"></v-system-bar> -->

    <v-main class="min-h-screen flex flex-col">
      <div class="relative flex flex-col mx-2 my-2 sm:m-8 border-x-8 border-b-8 border-amber-900">
        <div class="absolute h-2 w-1/2 bg-amber-900 top-0 right-0"></div>

        <StatsBar
          :level="characterStore.activeCharacter?.level ?? 1"
          :character-class="characterStore.activeCharacter?.character_class ?? ''"
          :attack="characterStore.activeCharacter?.base_attack ?? 0"
          :defense="characterStore.activeCharacter?.base_defense ?? 0"
          :stamina="`${characterStore.profile?.stamina ?? 0}/${characterStore.profile?.stamina_max ?? 10}`"
          :tokens="`${characterStore.profile?.tokens ?? 0}/${characterStore.profile?.tokens_max ?? 10}`"
          :satoshi="characterStore.profile?.satoshi ?? 0"
          :bank="characterStore.profile?.bank ?? 0"
        />

        <NavTabs v-model="group" />

        <div class="!bg-sand-replace border-b-8 border-amber-900">
          <v-row>
            <p class="text-2xl font-bold pt-2 text-gray-900 pl-2">{{ $t('theArena.title') }}</p>
            <v-spacer></v-spacer>
            <div class="flex justify-end pt-2 pr-2">
              <LanguageSelector class="rounded-md border-3 border-amber-900" :black-hover="true" />
            </div>
          </v-row>
          <p class="text-lg py-2 px-2 text-black text-justify">
            {{ $t('theArena.p1-1') }}
            <router-link class="text-blue-600" :to="{ name: 'MyCharacter' }">{{
              $t('theArena.characterPage')
            }}</router-link>
            {{ $t('theArena.p1-2') }}
          </p>
          <p class="text-lg py-2 px-2 text-black text-justify">
            {{ $t('theArena.p2-1') }}
            <router-link class="text-blue-600" :to="{ name: 'RecentBattles' }">{{
              $t('theArena.recentBattlesPage')
            }}</router-link>
            {{ $t('theArena.p2-2') }}
          </p>

          <div class="px-2 pb-2">
            <v-table class="border-2 border-amber-900 !bg-sand-replace table-fixed w-full">
              <thead>
                <tr class="border-b-2 border-amber-900">
                  <th class="border-r border-amber-900 pl-2 text-black !font-bold w-3/12">
                    {{ $t('theArena.name') }}
                  </th>
                  <th class="border-r border-amber-900 text-center !font-bold w-2/12">
                    <div class="flex items-center justify-center gap-1 pl-1">
                      <img :src="getImagePath('attack.svg')" class="h-4 w-4 sm:h-6 sm:w-6" />
                      <h4 class="text-black">/</h4>
                      <img :src="getImagePath('defense.svg')" class="h-5 w-5 sm:h-8 sm:w-8" />
                    </div>
                  </th>
                  <th class="border-r border-amber-900 text-black text-center !px-0 !font-bold">
                    {{ $t('theArena.winChance') }}
                  </th>
                  <th class="border-r border-amber-900 text-black text-center !px-0 !font-bold">
                    {{ $t('theArena.rewardSatoshi') }}
                  </th>
                  <th class="text-black text-center !px-1 !font-bold">
                    {{ $t('theArena.action') }}
                  </th>
                </tr>
              </thead>

              <tbody>
                <tr class="border-b border-amber-900">
                  <td class="border-r border-amber-900 !px-0">
                    <div class="flex items-center gap-2">
                      <img :src="getImagePath('thief.svg')" class="h-4 w-4 sm:h-6 sm:w-6" />
                      <div>
                        <div class="text-blue-600 text-xs font-bold">yats</div>
                        <div class="text-xs text-blue-600 font-bold">(Level 99)</div>
                      </div>
                    </div>
                  </td>

                  <td
                    class="border-r border-amber-900 text-black text-center text-xs font-bold !px-0"
                  >
                    255 / 25
                  </td>
                  <td
                    class="border-r border-amber-900 text-center text-xs font-bold text-green-700 !px-0"
                  >
                    92%
                  </td>
                  <td
                    class="border-r border-amber-900 text-center text-xs font-bold text-green-700 !px-0"
                  >
                    353
                  </td>

                  <td class="text-center !px-0">
                    <v-btn
                      class="!font-bold text-xs px-2 py-3 !rounded-md bg-fight-button"
                      size="x-small"
                      >{{ $t('theArena.fight') }}</v-btn
                    >
                  </td>
                </tr>
              </tbody>
            </v-table>
          </div>
        </div>

        <div class="!bg-sand-replace">
          <p class="text-2xl text-gray-900 font-bold pt-2 pl-2">{{ $t('theArena.training') }}</p>
          <p class="text-lg text-black py-2 px-2 text-justify">
            {{ $t('theArena.trainingp1-1') }}
            <router-link class="text-blue-600" :to="{ name: 'MyCharacter' }">{{
              $t('theArena.characterPage')
            }}</router-link>
            {{ $t('theArena.trainingp1-2') }}
          </p>

          <div class="px-2 pb-2">
            <v-table
              class="border-2 border-amber-900 !bg-sand-replace table-fixed w-full border-collapse"
            >
              <thead>
                <tr class="border-b-2 border-amber-900">
                  <th class="border-r border-amber-900 text-black pl-2 !font-bold w-3/12">
                    {{ $t('theArena.name') }}
                  </th>
                  <th class="border-r border-amber-900 text-black text-center !font-bold w-2/12">
                    <div class="flex items-center justify-center gap-1 pl-1">
                      <img :src="getImagePath('attack.svg')" class="h-4 w-4 sm:h-6 sm:w-6" />
                      <h4>/</h4>
                      <img :src="getImagePath('defense.svg')" class="h-5 w-5 sm:h-8 sm:w-8" />
                    </div>
                  </th>
                  <th class="border-r border-amber-900 text-black text-center !px-0 !font-bold">
                    {{ $t('theArena.winChance') }}
                  </th>
                  <th class="border-r border-amber-900 text-black text-center !px-0 !font-bold">
                    {{ $t('theArena.rewardSatoshi') }}
                  </th>
                  <th class="text-black text-center !px-1 !font-bold">
                    {{ $t('theArena.action') }}
                  </th>
                </tr>
              </thead>

              <tbody>
                <tr class="border-b border-amber-900">
                  <td class="border-r border-amber-900 px-1">
                    <div class="flex items-start">
                      <div
                        class="!bg-zinc-500 items-center rounded-sm px-1 font-bold"
                        style="font-size: var(--font-size-xxs); color: white"
                      >
                        {{ $t('theArena.trainingDummy') }}
                      </div>
                    </div>
                  </td>

                  <td
                    class="border-r border-amber-900 text-black text-center text-xs font-bold !px-0"
                  >
                    255 / 25
                  </td>
                  <td
                    class="border-r border-amber-900 text-center text-xs font-bold text-green-700 !px-0"
                  >
                    92%
                  </td>
                  <td
                    class="border-r border-amber-900 text-center text-xs font-bold text-green-700 !px-0"
                  >
                    353
                  </td>

                  <td class="text-center !px-0">
                    <v-btn
                      class="!font-bold text-xs px-2 py-3 !rounded-md bg-fight-button"
                      size="x-small"
                      >{{ $t('theArena.fight') }}</v-btn
                    >
                  </td>
                </tr>

                <tr class="border-b border-amber-900">
                  <td class="border-r border-amber-900 px-1">
                    <div class="flex items-start">
                      <div
                        class="!bg-zinc-500 items-center rounded-sm px-1 font-bold"
                        style="font-size: var(--font-size-xxs); color: white"
                      >
                        {{ $t('theArena.villageIdiot') }}
                      </div>
                    </div>
                  </td>

                  <td
                    class="border-r border-amber-900 text-black text-center text-xs font-bold !px-0"
                  >
                    255 / 25
                  </td>
                  <td
                    class="border-r border-amber-900 text-center text-xs font-bold text-green-700 !px-0"
                  >
                    92%
                  </td>
                  <td
                    class="border-r border-amber-900 text-center text-xs font-bold text-green-700 !px-0"
                  >
                    353
                  </td>

                  <td class="text-center !px-0">
                    <v-btn
                      class="!font-bold text-xs px-2 py-3 !rounded-md bg-fight-button"
                      size="x-small"
                      >{{ $t('theArena.fight') }}</v-btn
                    >
                  </td>
                </tr>

                <tr class="border-b border-amber-900">
                  <td class="border-r border-amber-900 px-1">
                    <div class="flex items-start">
                      <div
                        class="!bg-zinc-500 items-center rounded-sm px-1 font-bold"
                        style="font-size: var(--font-size-xxs); color: white"
                      >
                        {{ $t('theArena.amateurSwordman') }}
                      </div>
                    </div>
                  </td>

                  <td
                    class="border-r border-amber-900 text-black text-center text-xs font-bold !px-0"
                  >
                    255 / 25
                  </td>
                  <td
                    class="border-r border-amber-900 text-center text-xs font-bold text-green-700 !px-0"
                  >
                    92%
                  </td>
                  <td
                    class="border-r border-amber-900 text-center text-xs font-bold text-green-700 !px-0"
                  >
                    353
                  </td>

                  <td class="text-center !px-0">
                    <v-btn
                      class="!font-bold text-xs px-2 py-3 !rounded-md bg-fight-button"
                      size="x-small"
                      >{{ $t('theArena.fight') }}</v-btn
                    >
                  </td>
                </tr>

                <tr class="border-b border-amber-900">
                  <td class="border-r border-amber-900 px-1">
                    <div class="flex items-start">
                      <div
                        class="!bg-zinc-500 items-center rounded-sm px-1 font-bold"
                        style="font-size: var(--font-size-xxs); color: white"
                      >
                        {{ $t('theArena.theBlackKnight') }}
                      </div>
                    </div>
                  </td>

                  <td
                    class="border-r border-amber-900 text-black text-center text-xs font-bold !px-0"
                  >
                    255 / 25
                  </td>
                  <td
                    class="border-r border-amber-900 text-center text-xs font-bold text-green-700 !px-0"
                  >
                    92%
                  </td>
                  <td
                    class="border-r border-amber-900 text-center text-xs font-bold text-green-700 !px-0"
                  >
                    353
                  </td>

                  <td class="text-center !px-0">
                    <v-btn
                      class="!font-bold text-xs px-2 py-3 !rounded-md bg-fight-button"
                      size="x-small"
                      >{{ $t('theArena.fight') }}</v-btn
                    >
                  </td>
                </tr>
              </tbody>
            </v-table>
          </div>
        </div>
      </div>
    </v-main>
  </v-app>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import StatsBar from '../components/StatsBar.vue'
import NavTabs from '../components/NavTabs.vue'
import LanguageSelector from '@/components/LanguageSelector.vue'
import { useCharacterStore } from '@/stores/character'

export default defineComponent({
  components: { StatsBar, NavTabs, LanguageSelector },
  name: 'TheArena',
  setup() {
    const characterStore = useCharacterStore()
    return { characterStore }
  },
  data() {
    return {
      group: 'character' as string | null,
      boolsTooltip: [false, false, false, false, false] as boolean[],
    }
  },
  watch: {},
  methods: {
    hideToolTip(index: number): void {
      setTimeout(() => {
        this.boolsTooltip[index] = false
      }, 2000)
    },
    doLogin(): void {
      // Aquí puedes agregar la lógica para manejar el envío del formulario
      console.log('Formulario enviado')
    },
    getImagePath(filename: string): string {
      return new URL(`../assets/svg/${filename}`, import.meta.url).href
    },
  },
})
</script>

<style scoped>
:deep(.v-table) table {
  border-collapse: collapse;
}

:deep(.v-table) th,
:deep(.v-table) td {
  border-color: rgb(120 53 15) !important; /* amber-900 */
}
</style>
