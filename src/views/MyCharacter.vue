<template>
  <v-app>
    <!-- <v-system-bar color="deep-purple darken-3"></v-system-bar> -->

    <v-main class="min-h-screen flex flex-col">
      <div
        class="relative flex flex-col mx-2 my-2 sm:m-8 h-full border-x-8 border-b-8 border-amber-900"
      >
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
            <p class="text-2xl text-gray-900 font-bold pt-2 pl-2">{{ $t('myCharacter.title') }}</p>
            <v-spacer></v-spacer>
            <div class="flex justify-end pt-2 pr-2">
              <LanguageSelector class="rounded-md border-3 border-amber-900" :black-hover="true" />
            </div>
          </v-row>
          <p class="text-lg text-black py-2 px-2 text-justify">
            {{ $t('myCharacter.firstSectionDescription') }}
          </p>
          <p class="text-lg text-black py-2 px-2 text-justify">
            {{ $t('myCharacter.secondSectionDescription') }}
          </p>

          <Form class="space-y-4 md:space-y-6" :validation-schema="btcSchema" @submit="doSave">
            <div class="px-2">
              <label for="btcAddress" class="text-lg text-gray-900 font-bold pt-2">{{
                $t('myCharacter.bitcoinAddress')
              }}</label>
              <Field name="btcAddress" v-slot="{ field, errors }">
                <input
                  v-bind="field"
                  id="btcAddress"
                  type="text"
                  class="bg-gray-50 border text-gray-900 sm:text-sm rounded-lg block w-full sm:w-1/2 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  :class="
                    errors.length
                      ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
                      : 'border-gray-300 focus:ring-primary-600 focus:border-primary-600'
                  "
                  :placeholder="$t('myCharacter.bitcoinAddress')"
                />
                <p v-if="errors.length" class="mt-1 text-sm text-red-600">{{ errors[0] }}</p>
              </Field>
            </div>

            <v-btn
              :height="32"
              class="!ml-2 !bg-red-500 hover:bg-red-600 text-white rounded-md"
              type="submit"
            >
              <span class="text-white font-bold text-base px-4">{{ $t('myCharacter.save') }}</span>
            </v-btn>
          </Form>
          <p class="text-lg text-gray-900 font-bold pt-2 pl-2">{{ $t('myCharacter.myStats') }}</p>

          <div class="h-0.5 mx-2 my-2 bg-amber-900"></div>

          <div class="flex flex-row items-center">
            <div class="flex flex-row w-20">
              <p class="text-sm text-black pl-2 text-justify">{{ $t('myCharacter.username') }}</p>
            </div>
            <div class="w-15"></div>
            <div>
              <p class="text-sm text-black text-justify">
                {{ characterStore.profile?.username ?? '--' }}
              </p>
            </div>
            <div></div>
          </div>
          <div class="h-px mx-2 my-2 bg-amber-900"></div>
          <div class="flex flex-row items-center">
            <div class="flex flex-row w-35">
              <p class="text-sm text-black pl-2 text-justify">{{ $t('myCharacter.class') }}</p>
            </div>
            <div class="flex flex-row items-center">
              <p class="text-sm text-black text-justify">
                {{
                  characterStore.activeCharacter
                    ? $t(
                        `chooseClassModal.${characterStore.activeCharacter.character_class.toLowerCase()}`,
                      )
                    : '--'
                }}
              </p>
              <img
                v-if="characterStore.activeCharacter"
                :src="getClassImage(characterStore.activeCharacter.character_class)"
                class="w-10 h-10 ml-2"
              />
            </div>
            <v-spacer></v-spacer>
            <v-btn
              :height="32"
              class="mr-2 rounded-md !px-3 !py-1 bg-green-button"
              @click="showChooseClassModal = true"
            >
              <span class="capitalize text-white font-bold text-xs">{{
                $t('myCharacter.choose')
              }}</span>
              <span class="lowercase text-white font-bold text-xs ml-1">{{
                $t('myCharacter.class')
              }}</span>
            </v-btn>
          </div>
          <div class="h-px mx-2 my-2 bg-amber-900"></div>
          <div class="flex flex-row items-center">
            <div class="flex flex-row w-35">
              <p class="text-sm text-black pl-2 text-justify">{{ $t('myCharacter.level') }}</p>
            </div>
            <div>
              <p class="text-sm text-black text-justify">
                {{ characterStore.activeCharacter?.level ?? '--' }}
              </p>
            </div>
            <v-spacer></v-spacer>
            <div class="w-35">
              <span class="mr-2 text-sm text-black">{{ battlesProgressText }}</span>
            </div>
          </div>
          <div class="h-px mx-2 my-2 bg-amber-900"></div>
          <div class="flex flex-row items-center">
            <div class="flex flex-row w-35">
              <p class="text-sm text-black pl-2 text-justify">{{ $t('myCharacter.stamina') }}</p>
            </div>
            <div class="pr-3">
              <p class="text-sm text-black text-justify">
                {{ characterStore.profile?.stamina ?? 0 }}/{{
                  characterStore.profile?.stamina_max ?? 10
                }}
              </p>
            </div>
            <v-tooltip location="bottom" v-model="boolsTooltip[0]" :open-on-hover="false">
              <template v-slot:activator="{ props }">
                <v-icon
                  class="bg-black rounded-full p-4"
                  v-bind="props"
                  @click="openTooltip(0)"
                  color="grayTextButton"
                  >mdi-help</v-icon
                >
              </template>
              <span>{{ $t('myCharacter.tooltips.stamina') }}</span>
            </v-tooltip>

            <v-spacer></v-spacer>
            <v-btn
              :height="32"
              class="mr-2 !px-3 !py-1 !text-xs rounded-md bg-green-button"
              :loading="preparing"
              :disabled="
                (characterStore.profile?.stamina ?? 0) >=
                (characterStore.profile?.stamina_max ?? 10)
              "
              @click="startAdFlow"
            >
              <span class="text-white font-bold">{{ $t('myCharacter.getMoreStamina') }}</span>
            </v-btn>
          </div>
          <div class="h-px mx-2 my-2 bg-amber-900"></div>
          <div class="flex flex-row items-center">
            <div class="flex flex-row w-35">
              <p class="text-sm text-black pl-2 text-justify">{{ $t('myCharacter.tokens') }}</p>
            </div>
            <div>
              <p class="text-sm text-black pr-3 text-justify">
                {{ characterStore.profile?.tokens ?? 0 }}/{{
                  characterStore.profile?.tokens_max ?? 10
                }}
              </p>
            </div>
            <v-tooltip location="bottom" v-model="boolsTooltip[1]" :open-on-hover="false">
              <template v-slot:activator="{ props }">
                <v-icon
                  class="bg-black rounded-full p-4"
                  v-bind="props"
                  @click="openTooltip(1)"
                  color="grayTextButton"
                  >mdi-help</v-icon
                >
              </template>
              <span>{{ $t('myCharacter.tooltips.tokens') }}</span>
            </v-tooltip>
            <v-spacer></v-spacer>
            <div class="flex flex-col items-center mr-2">
              <v-btn
                :height="32"
                :disabled="true"
                class="!px-3 !py-1 !text-xs !font-bold !rounded-md !bg-green-button"
              >
                {{ $t('myCharacter.getMoreTokens') }}
              </v-btn>
            </div>
          </div>
          <div class="h-px mx-2 my-2 bg-amber-900"></div>
          <div class="flex flex-row items-center">
            <div class="flex flex-row w-35">
              <p class="text-sm text-black pl-2 text-justify">{{ $t('myCharacter.attack') }}</p>
            </div>
            <div>
              <p class="text-sm text-black pr-3 text-justify">
                {{ characterStore.activeCharacter?.base_attack ?? 0 }}
              </p>
            </div>
            <v-tooltip location="bottom" v-model="boolsTooltip[2]" :open-on-hover="false">
              <template v-slot:activator="{ props }">
                <v-icon
                  class="bg-black rounded-full p-4"
                  v-bind="props"
                  @click="openTooltip(2)"
                  color="grayTextButton"
                  >mdi-help</v-icon
                >
              </template>
              <span>{{ $t('myCharacter.tooltips.attack') }}</span>
            </v-tooltip>
            <v-spacer></v-spacer>
            <v-btn
              :height="32"
              :disabled="true"
              class="!mr-2 !px-3 !py-1 !text-xs !font-bold !rounded-md !min-h-8 !bg-[var(--color-green-button)]"
            >
              {{ $t('myCharacter.upgradeAttack') }}
            </v-btn>
          </div>
          <div class="h-px mx-2 my-2 bg-amber-900"></div>
          <div class="flex flex-row items-center">
            <div class="flex flex-row w-35">
              <p class="text-sm text-black pl-2 text-justify">{{ $t('myCharacter.defense') }}</p>
            </div>
            <div>
              <p class="text-sm text-black pr-3 text-justify">
                {{ characterStore.activeCharacter?.base_defense ?? 0 }}
              </p>
            </div>
            <v-tooltip location="bottom" v-model="boolsTooltip[3]" :open-on-hover="false">
              <template v-slot:activator="{ props }">
                <v-icon
                  class="bg-black rounded-full p-4"
                  v-bind="props"
                  @click="openTooltip(3)"
                  color="grayTextButton"
                  >mdi-help</v-icon
                >
              </template>
              <span>{{ $t('myCharacter.tooltips.defense') }}</span>
            </v-tooltip>
            <v-spacer></v-spacer>
            <v-btn
              :height="32"
              :disabled="true"
              class="!mr-2 !px-3 !py-1 !text-xs !font-bold !rounded-md !min-h-8 !bg-[var(--color-green-button)]"
            >
              {{ $t('myCharacter.upgradeDefense') }}
            </v-btn>
          </div>
          <div class="h-px mx-2 my-2 bg-amber-900"></div>
          <div class="flex flex-row items-center">
            <div class="flex flex-row w-20">
              <p class="text-sm text-black pl-2 text-justify">
                {{ $t('myCharacter.battleStats') }}
              </p>
            </div>
            <div class="w-15"></div>
            <div>
              <p class="text-sm text-black text-justify">
                {{ characterStore.profile?.battles_won ?? 0 }} {{ $t('myCharacter.won') }} /
                {{ characterStore.profile?.battles_lost ?? 0 }} {{ $t('myCharacter.lost') }}
              </p>
            </div>
            <div></div>
          </div>
          <div class="h-px mx-2 my-2 bg-amber-900"></div>
          <div class="flex flex-row items-center">
            <div class="flex flex-row w-20">
              <p class="text-sm text-black pl-2 text-justify">{{ $t('myCharacter.safetyTime') }}</p>
            </div>
            <div class="w-15"></div>
            <div>
              <p class="text-sm text-black text-justify">
                {{ characterStore.profile?.safety_time_until ?? '--' }}
              </p>
            </div>
            <div></div>
          </div>
          <div class="h-px mx-2 my-2 bg-amber-900"></div>
          <div class="flex flex-row items-center pb-2">
            <div class="flex flex-row w-35">
              <p class="text-sm text-black pl-2 text-justify">{{ $t('myCharacter.satoshi') }}</p>
            </div>
            <div>
              <p class="text-sm text-green-700 font-bold text-justify">
                {{ characterStore.profile?.satoshi ?? 0 }}
              </p>
            </div>
            <v-spacer></v-spacer>
            <v-btn
              :height="32"
              :disabled="true"
              class="!mr-2 !px-3 !py-1 !text-xs !font-bold !rounded-md !min-h-8 !bg-[var(--color-green-button)]"
            >
              {{ $t('myCharacter.withdraw') }}
            </v-btn>
            <div></div>
          </div>
        </div>
        <div class="h-24 !bg-sand-replace"></div>
      </div>
    </v-main>

    <ChooseClassModal
      v-model="showChooseClassModal"
      :current-class="characterStore.activeCharacter?.character_class ?? ''"
      :player-satoshi="characterStore.profile?.satoshi ?? 0"
      :is-first-selection="characterStore.needsClassSelection"
      :available-classes="characterStore.availableClasses"
      :unlocked-classes="characterStore.characters.map((c) => c.character_class)"
      @choose-class="handleChooseClass"
    />
  </v-app>
</template>

<script lang="ts">
import { defineComponent, ref, watch } from 'vue'
import { Form, Field } from 'vee-validate'
import * as yup from 'yup'
import StatsBar from '../components/StatsBar.vue'
import NavTabs from '../components/NavTabs.vue'
import LanguageSelector from '@/components/LanguageSelector.vue'
import ChooseClassModal from '@/components/ChooseClassModal.vue'
import { useTooltip } from '@/composables/useTooltip'
import { useStaminaReward } from '@/composables/useStaminaReward'
import { useCharacterStore } from '@/stores/character'
import { useAuthStore } from '@/stores/auth'
import { yellow } from 'vuetify/util/colors'

const btcSchema = yup.object({
  btcAddress: yup
    .string()
    .required('Bitcoin address is required')
    .matches(/^(bc1|[13])[a-zA-HJ-NP-Z0-9]{25,62}$/, 'Enter a valid Bitcoin address'),
})

export default defineComponent({
  components: {
    StatsBar,
    NavTabs,
    Form,
    Field,
    LanguageSelector,
    ChooseClassModal,
  },
  name: 'MyCharacter',
  setup() {
    const { boolsTooltip, openTooltip } = useTooltip(5, 5000)
    const characterStore = useCharacterStore()
    const authStore = useAuthStore()
    const showChooseClassModal = ref(false)
    const { preparing, startAdFlow } = useStaminaReward()

    watch(
      () => characterStore.needsClassSelection,
      (val) => {
        console.log('[MyCharacter] needsClassSelection changed:', val)
        if (val) showChooseClassModal.value = true
      },
      { immediate: true },
    )

    return {
      boolsTooltip,
      openTooltip,
      characterStore,
      authStore,
      showChooseClassModal,
      preparing,
      startAdFlow,
    }
  },
  data() {
    return {
      group: 'character' as string | null,
      btcSchema,
    }
  },
  computed: {
    battlesProgressText(): string {
      const char = this.characterStore.activeCharacter
      if (!char) return ''
      const winsInLevel = char.battles_won - Math.floor((5 * char.level * (char.level - 1)) / 2)
      const winsNeeded = char.level * 5
      return this.$t('myCharacter.battlesProgress', {
        current: Math.max(0, winsInLevel),
        total: winsNeeded,
      })
    },
  },
  methods: {
    doSave(values: Record<string, unknown>): void {
      console.log('Bitcoin address saved:', values.btcAddress)
    },
    battlesForLevel(level: number): number {
      // Victories needed to reach 'level' from level 1 (N=5)
      return (5 * level * (level - 1)) / 2
    },
    getImagePath(filename: string): string {
      return new URL(`../assets/svg/${filename}`, import.meta.url).href
    },
    getClassImage(characterClass: string): string {
      // 'merchant' SVG file has a typo in the filename
      const filename =
        characterClass.toLowerCase() === 'merchant'
          ? 'merchand.svg'
          : `${characterClass.toLowerCase()}.svg`
      return this.getImagePath(filename)
    },
    handleChooseClass(cls: string): void {
      const userId = this.authStore.user?.id
      if (!userId) return
      this.showChooseClassModal = false
      this.characterStore.selectClass(userId, cls).catch((err) => {
        console.error('Error selecting class:', err)
        // Reopen modal if the update failed
        this.showChooseClassModal = true
      })
    },
  },
})
</script>

<style scoped></style>
