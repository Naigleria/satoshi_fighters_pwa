<template>
  <v-app>
    <v-main
      class="min-h-screen flex flex-col bg-btc-lightning-mobile md:bg-btc-lightning bg-cover bg-center"
    >
      <!-- Card centrado vertical y horizontalmente -->
      <div class="flex flex-1 flex-col items-center justify-center px-4 py-8">
        <div
          class="w-full max-w-sm sm:max-w-md rounded-lg shadow-lg dark:bg-gray-900 dark:border dark:border-gray-700"
        >
          <div class="p-6 sm:p-8 space-y-4 md:space-y-6">
            <!-- Step: request (enter email) -->
            <template v-if="step === 'request'">
              <h1
                class="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white"
              >
                {{ $t('restorePassword.forgotTitle') }}
              </h1>
              <p class="text-sm text-gray-600 dark:text-gray-400">
                {{ $t('restorePassword.description') }}
              </p>
              <Form
                class="space-y-4 md:space-y-6"
                :validation-schema="requestSchema"
                @submit="sendResetLink"
              >
                <div>
                  <label
                    for="email"
                    class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >
                    {{ $t('common.email') }}
                  </label>
                  <Field
                    type="email"
                    name="email"
                    id="email"
                    class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-800 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
                    :placeholder="$t('login.emailPlaceholder')"
                  />
                  <ErrorMessage name="email" class="text-red-500 text-xs mt-1" />
                </div>
                <button
                  type="submit"
                  :disabled="loading"
                  class="w-full text-white bg-red-600 hover:bg-red-700 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {{ $t('restorePassword.sendLink') }}
                </button>
                <p class="text-sm font-light text-gray-900 dark:text-white">
                  {{ $t('restorePassword.alreadyHaveAccount') }}
                  <a
                    href="/"
                    class="font-medium text-blue-600 hover:underline dark:text-blue-400"
                    >{{ $t('common.login') }}</a
                  >
                </p>
              </Form>
            </template>

            <!-- Step: sent (check inbox) -->
            <template v-else-if="step === 'sent'">
              <h1
                class="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white"
              >
                {{ $t('restorePassword.emailSentTitle') }}
              </h1>
              <p class="text-sm text-gray-600 dark:text-gray-400">
                {{ $t('restorePassword.emailSentDescription') }}
              </p>
              <a
                href="/"
                class="block text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                {{ $t('restorePassword.backToLogin') }}
              </a>
            </template>

            <!-- Step: set (enter new password) -->
            <template v-else>
              <h1
                class="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white"
              >
                {{ $t('restorePassword.newPasswordTitle') }}
              </h1>
              <Form
                class="space-y-4 md:space-y-6"
                :validation-schema="setSchema"
                @submit="setNewPassword"
              >
                <div>
                  <label
                    for="password"
                    class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >
                    {{ $t('common.password') }}
                  </label>
                  <div class="relative">
                    <Field
                      :type="showPassword ? 'text' : 'password'"
                      name="password"
                      id="password"
                      placeholder="••••••••"
                      class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 pr-10 dark:bg-gray-800 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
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
                <div>
                  <label
                    for="repeat_password"
                    class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >
                    {{ $t('common.repeatPassword') }}
                  </label>
                  <div class="relative">
                    <Field
                      :type="showRepeatPassword ? 'text' : 'password'"
                      name="repeatPassword"
                      id="repeat_password"
                      placeholder="••••••••"
                      class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 pr-10 dark:bg-gray-800 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
                    />
                    <button
                      type="button"
                      @click="showRepeatPassword = !showRepeatPassword"
                      class="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 dark:text-gray-400"
                      tabindex="-1"
                    >
                      <v-icon size="20">{{
                        showRepeatPassword ? 'mdi-eye-off' : 'mdi-eye'
                      }}</v-icon>
                    </button>
                  </div>
                  <ErrorMessage name="repeatPassword" class="text-red-500 text-xs mt-1" />
                </div>
                <button
                  type="submit"
                  :disabled="loading"
                  class="w-full text-white bg-red-600 hover:bg-red-700 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {{ $t('restorePassword.restore') }}
                </button>
              </Form>
            </template>
          </div>
        </div>
      </div>

      <!-- Fila de personajes al fondo -->
      <div class="flex flex-row flex-wrap justify-center items-center gap-2 pb-4 px-4">
        <img
          v-for="path in charactersSvgPaths"
          :src="getImagePath(path)"
          :key="path"
          class="w-10 h-10 sm:w-14 sm:h-14 md:w-24 md:h-24"
        />
      </div>
    </v-main>
  </v-app>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { Form, Field, ErrorMessage } from 'vee-validate'
import { object, string, ref as yupRef } from 'yup'
import { mapActions } from 'pinia'
import { useAuthStore } from '@/stores/auth'
import { useAppToast } from '@/composables/useAppToast'
import { useLoading } from '@/composables/useLoading'
import { supabasePersist as supabase } from '@/utils/supabase'
import { mapSupabaseError } from '@/utils/supabaseErrorMapper'

const { showToast } = useAppToast()
const { withLoading } = useLoading()

export default defineComponent({
  name: 'RestorePassword',
  components: { Form, Field, ErrorMessage },
  data() {
    return {
      step: 'request' as 'request' | 'sent' | 'set',
      loading: false,
      showPassword: false,
      showRepeatPassword: false,
      unsubscribe: null as (() => void) | null,
      charactersSvgPaths: [
        'warrior.svg',
        'paladin.svg',
        'merchand.svg',
        'guardian.svg',
        'berserker.svg',
        'thief.svg',
      ] as string[],
    }
  },
  computed: {
    requestSchema() {
      return object({
        email: string()
          .required(this.$t('restorePassword.validation.emailRequired'))
          .email(this.$t('restorePassword.validation.emailInvalid')),
      })
    },
    setSchema() {
      return object({
        password: string()
          .required(this.$t('restorePassword.validation.passwordRequired'))
          .min(6, this.$t('restorePassword.validation.passwordMin')),
        repeatPassword: string()
          .required(this.$t('restorePassword.validation.repeatPasswordRequired'))
          .oneOf([yupRef('password')], this.$t('restorePassword.validation.passwordsMustMatch')),
      })
    },
  },
  mounted() {
    // Si venimos del query param (vía AuthCallback)
    if (this.$route.query.recovery === 'true') {
      this.step = 'set'
      return
    }
    // Si el email redirige directamente aquí, Supabase procesa el hash y dispara el evento
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') {
        this.step = 'set'
      }
    })
    this.unsubscribe = data.subscription.unsubscribe
  },
  beforeUnmount() {
    this.unsubscribe?.()
  },
  methods: {
    ...mapActions(useAuthStore, ['sendPasswordResetEmail', 'updatePassword']),
    async sendResetLink(values: Record<string, unknown>) {
      const { email } = values as { email: string }
      this.loading = true
      try {
        await withLoading(
          () => this.sendPasswordResetEmail(email),
          this.$t('restorePassword.loadingSendLink'),
        )
        this.step = 'sent'
      } catch (error: unknown) {
        showToast(mapSupabaseError((error as Error).message, this.$t.bind(this)), 'error')
      } finally {
        this.loading = false
      }
    },
    async setNewPassword(values: Record<string, unknown>) {
      const { password } = values as { password: string }
      this.loading = true
      try {
        await withLoading(
          () => this.updatePassword(password),
          this.$t('restorePassword.loadingUpdate'),
        )
        showToast(this.$t('restorePassword.toast.passwordUpdated'), 'success')
        this.$router.replace({ name: 'Login' })
      } catch (error: unknown) {
        showToast(mapSupabaseError((error as Error).message, this.$t.bind(this)), 'error')
      } finally {
        this.loading = false
      }
    },
    getImagePath(filename: string): string {
      return new URL(`../assets/svg/${filename}`, import.meta.url).href
    },
  },
})
</script>

<style scoped></style>
