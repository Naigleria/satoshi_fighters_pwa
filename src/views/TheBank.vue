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
            <p class="text-2xl text-gray-900 font-bold pt-2 pl-2">{{ $t('bank.title') }}</p>
            <v-spacer></v-spacer>
            <div class="flex justify-end pt-2 pr-2">
              <LanguageSelector class="rounded-md border-3 border-amber-900" :black-hover="true" />
            </div>
          </v-row>
          <p class="text-lg py-2 px-2 text-black text-justify">
            {{ $t('bank.p1-1') }}
          </p>
          <v-col>
            <span class="block px-2 text-black"> {{ $t('bank.bankLimit') }} 5000 </span>
            <span class="block px-2 text-black"> {{ $t('bank.bankAccount') }} 5000/5000 </span>
          </v-col>
          <p class="text-2xl text-gray-900 font-bold pt-2 pl-2">{{ $t('bank.quickActions') }}</p>
          <div class="flex flex-col items-start gap-2 px-2 pb-2">
            <v-btn  :height="32" class="!mr-2 !px-3 !py-1 !text-xs !font-bold !rounded-md !bg-green-button">
              <span class="text-white"
                >{{ $t('bank.depositMax') }} (0 {{ $t('myCharacter.satoshi') }})</span
              >
            </v-btn>
            <v-btn  :height="32" class="!mr-2 !px-3 !py-1 !text-xs !font-bold !rounded-md !bg-green-button">
              <span class="text-white"
                >{{ $t('bank.withdrawMax') }} (5000 {{ $t('myCharacter.satoshi') }})</span
              >
            </v-btn>
          </div>
          <div class="h-px mx-2 my-2 bg-amber-900"></div>

          <!-- Deposit & Withdraw forms -->
          <v-col class="px-2">
            <!-- Deposit -->
            <div>
              <p class="text-2xl text-gray-900 font-bold mb-2">{{ $t('bank.deposit') }}</p>
              <Form :validation-schema="depositSchema" @submit="doDeposit">
                <label class="block text-gray-900 text-base font-semibold mb-1">{{
                  $t('bank.amount')
                }}</label>
                <Field
                  name="depositAmount"
                  type="number"
                  class="bg-gray-50 border text-gray-900 sm:text-sm rounded-lg block w-full sm:w-1/2 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                />
                <ErrorMessage name="depositAmount" class="text-red-500 text-xs mb-2 block" />
                <v-btn
                  type="submit"
                  :height="32"
                   class="!mt-2 !mr-2 !px-3 !py-1 !text-xs !font-bold !rounded-md !bg-green-button"
                >
                  <span class="text-white">{{ $t('bank.deposit') }}</span>
                </v-btn>
              </Form>
            </div>
            <div class="h-px my-2 bg-amber-900"></div>
            <!-- Withdraw -->
            <div>
              <p class="text-2xl text-gray-900 font-bold mb-2">{{ $t('bank.withdraw') }}</p>
              <Form :validation-schema="withdrawSchema" @submit="doWithdraw">
                <label class="block text-gray-900 text-base font-semibold mb-1">{{
                  $t('bank.amount')
                }}</label>
                <Field
                  name="withdrawAmount"
                  type="number"
                  class="bg-gray-50 border text-gray-900 sm:text-sm rounded-lg block w-full sm:w-1/2 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                />
                <ErrorMessage name="withdrawAmount" class="text-red-500 text-xs mb-2 block" />
                <v-btn
                  type="submit"
                  :height="32"
                  class="!mt-2 mb-2 !mr-2 !px-3 !py-1 !text-xs !font-bold !rounded-md !bg-green-button"
                >
                  <span class="text-white">{{ $t('bank.withdraw') }}</span>
                </v-btn>
              </Form>
            </div>
          </v-col>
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
  name: 'Bank',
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
