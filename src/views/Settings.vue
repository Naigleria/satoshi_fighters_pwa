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
            <p class="text-2xl text-gray-900 font-bold pt-2 pl-2">{{ $t('settings.title') }}</p>
            <v-spacer></v-spacer>
            <div class="flex justify-end pt-2 pr-2">
              <LanguageSelector class="rounded-md border-3 border-amber-900" :black-hover="true" />
            </div>
          </v-row>
          <v-row class="items-center mt-2 ml-1 mr-2">
            <span class="pl-2 text-sm text-black font-medium">{{ $t('settings.darkMode') }}</span>
            <v-spacer />
            <label class="relative inline-flex cursor-pointer items-center">
            <input
              v-model="isDarkTheme"
              type="checkbox"
              class="peer sr-only"
            />

            <div
              class="relative h-8 w-16 rounded-full
                    bg-gradient-to-r from-yellow-300 to-orange-400
                    transition-all duration-500
                    peer-checked:from-blue-400
                    peer-checked:to-indigo-500
                    after:absolute
                    after:left-1
                    after:top-1
                    after:flex
                    after:h-6
                    after:w-6
                    after:items-center
                    after:justify-center
                    after:rounded-full
                    after:bg-white
                    after:text-sm
                    after:shadow-md
                    after:transition-all
                    after:duration-500
                    after:content-['☀️']
                    peer-checked:after:translate-x-8
                    peer-checked:after:content-['🌙']"
            ></div>
          </label>


          </v-row>
          <v-btn
            :height="32"
            class="!mt-2 mb-2 ml-2 !mr-2 !px-3 !py-1 !text-xs !font-bold !rounded-md !bg-green-button"
            @click="changePasswordDialog = true"
          >
            <span class="text-white">{{ $t('settings.changePassword') }}</span>
          </v-btn>
        </div>
      </div>
    </v-main>

    <!-- Modal cambiar contraseña -->
    <v-dialog v-model="changePasswordDialog" max-width="400">
      <v-card>
        <v-card-title class="text-base font-semibold pt-4 px-4">
          {{ $t('settings.changePasswordModal.title') }}
        </v-card-title>
        <Form :validation-schema="changePasswordSchema" @submit="doChangePassword">
          <v-card-text class="px-4 pb-2 space-y-3">
            <p class="text-sm text-gray-500">
              {{ $t('settings.changePasswordModal.description') }}
            </p>
            <div>
              <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                {{ $t('settings.changePasswordModal.newPassword') }}
              </label>
              <div class="relative">
                <Field
                  :type="showNewPassword ? 'text' : 'password'"
                  name="password"
                  placeholder="••••••••"
                  class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 pr-10 dark:bg-gray-800 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                />
                <button
                  type="button"
                  @click="showNewPassword = !showNewPassword"
                  class="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 dark:text-gray-400"
                  tabindex="-1"
                >
                  <v-icon size="20">{{ showNewPassword ? 'mdi-eye-off' : 'mdi-eye' }}</v-icon>
                </button>
              </div>
              <ErrorMessage name="password" class="text-red-500 text-xs mt-1" />
            </div>
            <div>
              <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                {{ $t('settings.changePasswordModal.confirmPassword') }}
              </label>
              <div class="relative">
                <Field
                  :type="showConfirmPassword ? 'text' : 'password'"
                  name="confirmPassword"
                  placeholder="••••••••"
                  class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 pr-10 dark:bg-gray-800 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                />
                <button
                  type="button"
                  @click="showConfirmPassword = !showConfirmPassword"
                  class="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 dark:text-gray-400"
                  tabindex="-1"
                >
                  <v-icon size="20">{{ showConfirmPassword ? 'mdi-eye-off' : 'mdi-eye' }}</v-icon>
                </button>
              </div>
              <ErrorMessage name="confirmPassword" class="text-red-500 text-xs mt-1" />
            </div>
          </v-card-text>
          <v-card-actions class="px-4 pb-4 gap-2">
            <v-spacer />
            <button
              type="button"
              @click="changePasswordDialog = false"
              class="text-sm text-gray-500 hover:underline px-4 py-2"
            >
              {{ $t('common.cancel') }}
            </button>
            <button
              type="submit"
              class="text-sm text-white bg-blue-600 hover:bg-blue-700 font-medium rounded-lg px-4 py-2"
            >
              {{ $t('settings.changePasswordModal.save') }}
            </button>
          </v-card-actions>
        </Form>
      </v-card>
    </v-dialog>
  </v-app>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue'
import { useTheme } from 'vuetify'
import { Form, Field, ErrorMessage } from 'vee-validate'
import { object, string, ref as yupRef } from 'yup'
import { mapActions } from 'pinia'
import { useAuthStore } from '@/stores/auth'
import { useAppToast } from '@/composables/useAppToast'
import { useLoading } from '@/composables/useLoading'
import { mapSupabaseError } from '@/utils/supabaseErrorMapper'
import { useCharacterStore } from '@/stores/character'
import StatsBar from '../components/StatsBar.vue'
import NavTabs from '../components/NavTabs.vue'
import LanguageSelector from '@/components/LanguageSelector.vue'

const { showToast } = useAppToast()
const { withLoading } = useLoading()

export default defineComponent({
  components: { StatsBar, NavTabs, LanguageSelector, Form, Field, ErrorMessage },
  name: 'Settings',
  setup() {
    const theme = useTheme()
    const isDarkTheme = computed({
      get: () => theme.global.name.value === 'dark',
      set: (value: boolean) => {
        const name = value ? 'dark' : 'light'
        theme.global.name.value = name
        localStorage.setItem('appTheme', name)
      },
    })
    const characterStore = useCharacterStore()
    return { isDarkTheme, characterStore }
  },
  data() {
    return {
      group: 'character' as string | null,
      changePasswordDialog: false,
      showNewPassword: false,
      showConfirmPassword: false,
    }
  },
  computed: {
    changePasswordSchema() {
      return object({
        password: string()
          .required(this.$t('settings.validation.passwordRequired'))
          .min(6, this.$t('settings.validation.passwordMin')),
        confirmPassword: string()
          .required(this.$t('settings.validation.repeatPasswordRequired'))
          .oneOf([yupRef('password')], this.$t('settings.validation.passwordsMustMatch')),
      })
    },
  },
  methods: {
    ...mapActions(useAuthStore, ['updatePassword']),
    async doChangePassword(values: Record<string, unknown>) {
      const { password } = values as { password: string }
      try {
        await withLoading(() => this.updatePassword(password), this.$t('settings.loading'))
        this.changePasswordDialog = false
        showToast(this.$t('settings.toast.passwordUpdated'), 'success')
      } catch (error: unknown) {
        showToast(mapSupabaseError((error as Error).message, this.$t.bind(this)), 'error')
      }
    },
  },
})
</script>

<style scoped>

</style>
