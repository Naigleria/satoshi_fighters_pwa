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

        <div class="!bg-sand-replace border-amber-900">
          <v-row>
            <p class="text-2xl text-gray-900 font-bold pt-2 pl-2">
              {{ $t('recentBattles.title') }}
            </p>
            <v-spacer></v-spacer>
            <div class="flex justify-end pt-2 pr-2">
              <LanguageSelector class="rounded-md border-3 border-amber-900" :black-hover="true" />
            </div>
          </v-row>
          <p class="text-lg text-black py-2 px-2 text-justify">
            {{ $t('recentBattles.p1-1') }}
          </p>

          <div class="h-px mx-2 my-2 bg-amber-900"></div>
          <p class="text-lg text-gray-900 font-bold pl-2">{{ $t('recentBattles.yourAttacks') }}</p>
          <div class="px-2 pb-2">
            <v-table
              class="border-2 border-amber-900 !bg-sand-replace table-fixed w-full border-collapse"
            >
              <thead>
                <tr class="border-b-2 border-amber-900 font-bold">
                  <th class="border-r border-amber-900 text-black pl-2 w-4/11 !font-bold">
                    {{ $t('recentBattles.name') }}
                  </th>
                  <th class="border-r border-amber-900 text-center !px-0 w-3/12 !font-bold">
                    <div class="flex items-center justify-center gap-1 pl-1">
                      <img :src="getImagePath('attack.svg')" class="h-6 w-6" />
                      <h4 class="text-black">/</h4>
                      <img :src="getImagePath('defense.svg')" class="h-8 w-8" />
                    </div>
                  </th>
                  <th class="border-r border-amber-900 text-black text-center !px-0 !font-bold">
                    {{ $t('recentBattles.satoshi') }}
                  </th>
                  <th class="text-black text-center !px-1 !font-bold">
                    {{ $t('recentBattles.result') }}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-amber-900">
                  <td class="border-r border-amber-900 !px-0">
                    <div class="flex items-center gap-2">
                      <img :src="getImagePath('thief.svg')" class="h-6 w-6" />
                      <div>
                        <div class="text-blue-600 text-xs font-bold">yats</div>
                        <div class="text-blue-600 text-xs font-bold">(Level 99)</div>
                      </div>
                    </div>
                  </td>
                  <td
                    class="border-r border-amber-900 text-black text-center text-xs font-bold !px-0"
                  >
                    255 / 5
                  </td>
                  <td
                    class="border-r border-amber-900 text-center text-green-700 text-xs font-bold !px-0"
                  >
                    231
                  </td>

                  <td class="text-center !px-1">
                    <div class=" inline-block px-3 py-1 rounded-md bg-green-button">
                      <span class="text-white text-xs font-bold">{{
                        $t('recentBattles.won')
                      }}</span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </v-table>
          </div>
          <div class="h-px mx-2 my-2 bg-amber-900"></div>
          <p class="text-lg text-gray-900 font-bold pl-2">
            {{ $t('recentBattles.attacksByOthers') }}
          </p>
          <div class="px-2 pb-2">
            <v-table
              class="border-2 border-amber-900 !bg-sand-replace table-fixed w-full border-collapse"
            >
              <thead>
                <tr class="border-b-2 border-amber-900">
                  <th class="border-r border-amber-900 text-black pl-2 !font-bold w-3/10">
                    {{ $t('recentBattles.name') }}
                  </th>
                  <th
                    class="border-r border-amber-900 text-black text-center !px-0 !font-bold w-3/12"
                  >
                    <div class="flex items-center justify-center gap-1 pl-1">
                      <img :src="getImagePath('attack.svg')" class="h-6 w-6" />
                      <h4 class="text-black">/</h4>
                      <img :src="getImagePath('defense.svg')" class="h-8 w-8" />
                    </div>
                  </th>
                  <th class="border-r border-amber-900 text-black text-center !px-1 !font-bold">
                    {{ $t('recentBattles.satoshi') }}
                  </th>
                  <th class="border-r border-amber-900 text-black text-center !px-1 !font-bold">
                    {{ $t('recentBattles.result') }}
                  </th>
                  <th class="text-black text-center !px-1 !font-bold">
                    {{ $t('recentBattles.action') }}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-amber-900">
                  <td class="border-r border-amber-900 !px-0">
                    <div class="flex items-center gap-2">
                      <img :src="getImagePath('thief.svg')" class="h-6 w-6" />
                      <div>
                        <div class="text-blue-600 text-xs font-bold">yats</div>
                        <div class="text-blue-600 text-xs font-bold">(Level 99)</div>
                      </div>
                    </div>
                  </td>
                  <td
                    class="border-r border-amber-900 text-black text-center text-xs font-bold !px-0"
                  >
                    255 / 5
                  </td>
                  <td
                    class="border-r border-amber-900 text-center text-xs font-bold text-green-700 !px-0"
                  >
                    353
                  </td>

                  <td class="text-center border-r border-amber-900 !px-1">
                    <div class="inline-block px-3 py-1  rounded-md bg-green-button">
                      <span class="text-white text-xs font-bold">{{
                        $t('recentBattles.won')
                      }}</span>
                    </div>
                  </td>
                  <td class="text-center !px-1">
                    <div class="inline-block px-3 py-1 rounded-md bg-green-button">
                      <span class="text-white text-xs font-bold">{{
                        $t('recentBattles.won')
                      }}</span>
                    </div>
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
import { Form, Field, ErrorMessage, type GenericObject } from 'vee-validate'
import * as yup from 'yup'
import StatsBar from '../components/StatsBar.vue'
import NavTabs from '../components/NavTabs.vue'
import LanguageSelector from '@/components/LanguageSelector.vue'
import { useCharacterStore } from '@/stores/character'

export default defineComponent({
  components: { StatsBar, NavTabs, LanguageSelector, Form, Field, ErrorMessage },
  name: 'RecentBattles',
  setup() {
    const characterStore = useCharacterStore()
    return { characterStore }
  },
  data() {
    const walletBalance = 181
    const bankBalance = 5000
    const bankLimit = 5000

    return {
      group: 'character' as string | null,
      boolsTooltip: [false, false, false, false, false] as boolean[],
      walletBalance,
      bankBalance,
      bankLimit,
      depositSchema: yup.object({
        depositAmount: yup
          .number()
          .typeError(() => (this as any).$t('bank.validation.amountRequired'))
          .required(() => (this as any).$t('bank.validation.amountRequired'))
          .integer(() => (this as any).$t('bank.validation.amountInteger'))
          .positive(() => (this as any).$t('bank.validation.amountPositive'))
          .max(walletBalance, () => (this as any).$t('bank.validation.depositExceedsWallet')),
      }),
      withdrawSchema: yup.object({
        withdrawAmount: yup
          .number()
          .typeError(() => (this as any).$t('bank.validation.amountRequired'))
          .required(() => (this as any).$t('bank.validation.amountRequired'))
          .integer(() => (this as any).$t('bank.validation.amountInteger'))
          .positive(() => (this as any).$t('bank.validation.amountPositive'))
          .max(bankBalance, () => (this as any).$t('bank.validation.withdrawExceedsBank')),
      }),
    }
  },
  watch: {},
  methods: {
    hideToolTip(index: number): void {
      setTimeout(() => {
        this.boolsTooltip[index] = false
      }, 2000)
    },
    doDeposit(values: GenericObject): void {
      console.log('Deposit:', (values as { depositAmount: number }).depositAmount)
    },
    doWithdraw(values: GenericObject): void {
      console.log('Withdraw:', (values as { withdrawAmount: number }).withdrawAmount)
    },
    getImagePath(filename: string): string {
      return new URL(`../assets/svg/${filename}`, import.meta.url).href
    },
  },
})
</script>

<style scoped></style>
