<template>
  <v-app>
    <v-main class="flex flex-col bg-btc-lightning-mobile md:bg-btc-lightning bg-cover bg-center">
      <!-- Card centrado vertical y horizontalmente -->
      <div class="flex flex-1 flex-col items-center justify-center px-4">
        <div
          class="w-full max-w-sm sm:max-w-md rounded-lg shadow-lg dark:bg-gray-900 dark:border dark:border-gray-700"
        >
          <div class="pt-3 px-6 pb-6 sm:pt-4 sm:px-8 sm:pb-8 space-y-4 md:space-y-6">
            <!-- Language selector -->
            <div class="flex justify-end">
              <LanguageSelector />
            </div>

            <h1
              class="text-xl font-bold leading-tight tracking-tight color:sand-replace md:text-2xl dark:text-white"
            >
              {{ $t('login.title') }}
            </h1>
            <Form class="space-y-4 md:space-y-6" :validation-schema="loginSchema" @submit="doLogin">
              <div>
                <label
                  for="email"
                  class="block mb-2 text-sm font-medium text-black-900 dark:text-white"
                  >{{ $t('common.email') }}</label
                >
                <Field
                  type="email"
                  name="email"
                  id="email"
                  class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-800 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  :placeholder="$t('login.emailPlaceholder')"
                />
                <ErrorMessage name="email" class="text-red-500 text-xs mt-1" />
              </div>
              <div>
                <label
                  for="password"
                  class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >{{ $t('common.password') }}</label
                >
                <div class="relative">
                  <Field
                    :type="showPassword ? 'text' : 'password'"
                    name="password"
                    id="password"
                    placeholder="••••••••"
                    class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 pr-10 dark:bg-gray-800 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  />
                  <button
                    type="button"
                    @click="showPassword = !showPassword"
                    class="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 dark:text-gray-400"
                    tabindex="-1"
                  >
                    <v-icon size="20">{{ showPassword ? 'mdi-eye-off' : 'mdi-eye' }}</v-icon>
                  </button>
                </div>
                <ErrorMessage name="password" class="text-red-500 text-xs mt-1" />
              </div>
              <div class="flex items-center justify-between">
                <div class="flex items-start">
                  <div class="flex items-center h-5">
                    <input
                      id="remember"
                      aria-describedby="remember"
                      type="checkbox"
                      v-model="rememberMe"
                      class="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-2 focus:ring-blue-600 dark:bg-gray-800 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800"
                    />
                  </div>
                  <div class="ml-3 text-sm">
                    <label for="remember" class="text-gray-900 dark:text-white">{{
                      $t('login.rememberMe')
                    }}</label>
                  </div>
                </div>
                <a
                  href="restore-password"
                  class="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
                  >{{ $t('login.forgotPassword') }}</a
                >
              </div>
              <button
                type="submit"
                class="w-full text-white bg-red-600 hover:bg-red-700 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-800"
              >
                {{ $t('common.login') }}
              </button>
              <p class="text-sm font-light text-gray-900 dark:text-white">
                {{ $t('login.noAccount') }}
                <a
                  href="signup"
                  class="font-medium text-blue-600 hover:underline dark:text-blue-400"
                  >{{ $t('login.createAccount') }}</a
                >
              </p>
              <p class="text-sm font-light text-gray-900 dark:text-white">
                {{ $t('login.noConfirmEmail') }}
                <button
                  type="button"
                  @click="resendDialog = true"
                  class="font-medium !text-blue-600 hover:underline dark:!text-blue-400"
                >
                  {{ $t('login.resendEmail') }}
                </button>
              </p>
            </Form>
          </div>
        </div>
      </div>

      <!-- Fila de personajes al fondo -->
      <div class="flex flex-row flex-wrap justify-center items-center gap-2 pb-4 px-4">
        <img
          v-for="path in charactersSvgPaths"
          :src="getImagePath(path)"
          :key="path"
          class="w-12 h-12 sm:w-12 sm:h-12 md:w-20 md:h-20"
        />
      </div>
    </v-main>

    <!-- Modal reenviar confirmación -->
    <v-dialog v-model="resendDialog" max-width="400">
      <v-card>
        <v-card-title class="text-base font-semibold pt-4 px-4">
          {{ $t('login.resendModal.title') }}
        </v-card-title>
        <Form
          :validation-schema="resendSchema"
          :initial-values="{ resendEmail: resendEmail }"
          @submit="resendConfirmation"
        >
          <v-card-text class="px-4 pb-2">
            <p class="text-sm text-gray-500 mb-3">
              {{ $t('login.resendModal.description') }}
            </p>
            <Field
              type="email"
              name="resendEmail"
              :placeholder="$t('login.resendModal.emailPlaceholder')"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-800 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            />
            <ErrorMessage name="resendEmail" class="text-red-500 text-xs mt-1" />
          </v-card-text>
          <v-card-actions class="px-4 pb-4 gap-2">
            <v-spacer />
            <button
              type="button"
              @click="resendDialog = false"
              class="text-sm text-gray-500 hover:underline px-4 py-2"
            >
              {{ $t('common.cancel') }}
            </button>
            <button
              type="submit"
              :disabled="resendCooldown > 0"
              class="text-sm text-white bg-blue-600 hover:bg-blue-700 font-medium rounded-lg px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{
                resendCooldown > 0
                  ? $t('common.resendIn', { seconds: resendCooldown })
                  : $t('common.resend')
              }}
            </button>
          </v-card-actions>
        </Form>
      </v-card>
    </v-dialog>
  </v-app>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { Form, Field, ErrorMessage } from 'vee-validate'
import { object, string } from 'yup'
import { mapState, mapActions } from 'pinia'
import { useAuthStore } from '@/stores/auth'
import { useAppToast } from '@/composables/useAppToast'
import { useLoading } from '@/composables/useLoading'
import LanguageSelector from '@/components/LanguageSelector.vue'
import { mapSupabaseError } from '@/utils/supabaseErrorMapper'

const { showToast } = useAppToast()
const { withLoading } = useLoading()

export default defineComponent({
  name: 'Login',
  components: { Form, Field, ErrorMessage, LanguageSelector },
  data() {
    return {
      rememberMe: false,
      showPassword: false,
      resendEmail: '' as string,
      resendDialog: false,
      charactersSvgPaths: [
        'warrior.svg',
        'paladin.svg',
        'merchand.svg',
        'guardian.svg',
        'berserker.svg',
        'thief.svg',
      ],
    }
  },
  computed: {
    ...mapState(useAuthStore, ['resendCooldown']),
    loginSchema() {
      return object({
        email: string()
          .required(this.$t('login.validation.emailRequired'))
          .email(this.$t('login.validation.emailInvalid')),
        password: string()
          .required(this.$t('login.validation.passwordRequired'))
          .min(6, this.$t('login.validation.passwordMin')),
      })
    },
    resendSchema() {
      return object({
        resendEmail: string()
          .required(this.$t('login.validation.emailRequired'))
          .email(this.$t('login.validation.emailInvalid')),
      })
    },
  },
  methods: {
    ...mapActions(useAuthStore, ['login', 'resendConfirmationEmail']),
    async doLogin(values: Record<string, unknown>) {
      const { email, password } = values as { email: string; password: string }
      this.resendEmail = email
      try {
        await withLoading(
          () => this.login(email, password, this.rememberMe),
          this.$t('login.loading'),
        )
        this.$router.replace({ name: 'MyCharacter' })
      } catch (error: unknown) {
        showToast(mapSupabaseError((error as Error).message, this.$t.bind(this)), 'error')
      }
    },
    async resendConfirmation(values: Record<string, unknown>) {
      const email = values.resendEmail as string
      this.resendEmail = email
      try {
        await withLoading(
          () => this.resendConfirmationEmail(email),
          this.$t('login.resendingEmail'),
        )
        this.resendDialog = false
        showToast(this.$t('login.toast.emailResent'), 'success')
      } catch (error: unknown) {
        showToast(mapSupabaseError((error as Error).message, this.$t.bind(this)), 'error')
      }
    },
    getImagePath(filename: string): string {
      return new URL(`../assets/svg/${filename}`, import.meta.url).href
    },
  },
})
</script>

<style scoped></style>
