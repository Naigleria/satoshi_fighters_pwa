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
            <h1
              class="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white"
            >
              {{ $t('signup.title') }}
            </h1>
            <Form
              class="space-y-4 md:space-y-6"
              :validation-schema="signupSchema"
              @submit="validateFormData"
            >
              <div>
                <label
                  for="username"
                  class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >{{ $t('signup.username') }}</label
                >
                <Field
                  type="text"
                  name="username"
                  id="username"
                  class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-800 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  :placeholder="$t('signup.usernamePlaceholder')"
                />
                <ErrorMessage name="username" class="text-red-500 text-xs mt-1" />
              </div>
              <div>
                <label
                  for="email"
                  class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >{{ $t('common.email') }}</label
                >
                <Field
                  type="email"
                  name="email"
                  id="email"
                  class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-800 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  :placeholder="$t('signup.emailPlaceholder')"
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
              <div>
                <label
                  for="repeat_password"
                  class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >{{ $t('common.repeatPassword') }}</label
                >
                <div class="relative">
                  <Field
                    :type="showRepeatPassword ? 'text' : 'password'"
                    name="repeat_password"
                    id="repeat_password"
                    placeholder="••••••••"
                    class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 pr-10 dark:bg-gray-800 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  />
                  <button
                    type="button"
                    @click="showRepeatPassword = !showRepeatPassword"
                    class="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 dark:text-gray-400"
                    tabindex="-1"
                  >
                    <v-icon size="20">{{ showRepeatPassword ? 'mdi-eye-off' : 'mdi-eye' }}</v-icon>
                  </button>
                </div>
                <ErrorMessage name="repeat_password" class="text-red-500 text-xs mt-1" />
              </div>
              <div class="flex items-center justify-between">
                <div class="flex items-start">
                  <div class="flex items-center h-5">
                    <input
                      id="remember"
                      aria-describedby="remember"
                      type="checkbox"
                      v-model="agreedToTerms"
                      class="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-2 focus:ring-blue-600 dark:bg-gray-800 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800"
                    />
                  </div>
                  <p class="text-sm font-light text-gray-900 dark:text-white ml-2">
                    {{ $t('signup.agreedToTerms') }}
                    <a
                      href="/"
                      class="font-medium text-blue-600 hover:underline dark:text-blue-400"
                      >{{ $t('signup.termsOfService') }}</a
                    >
                  </p>
                </div>
              </div>
              <button
                type="submit"
                class="w-full text-white bg-red-600 hover:bg-red-700 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-800"
              >
                {{ $t('signup.createAccount') }}
              </button>
              <p class="text-sm font-light text-gray-900 dark:text-white">
                {{ $t('signup.alreadyHaveAccount') }}
                <a href="/" class="font-medium text-blue-600 hover:underline dark:text-blue-400">{{
                  $t('common.login')
                }}</a>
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
          class="w-10 h-10 sm:w-14 sm:h-14 md:w-24 md:h-24"
        />
      </div>
    </v-main>
  </v-app>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { Form, Field, ErrorMessage } from 'vee-validate'
import { object, string, ref } from 'yup'
import { getActiveClient } from '@/utils/supabase'
import { useAppToast } from '@/composables/useAppToast'
import { useLoading } from '@/composables/useLoading'
import { mapSupabaseError } from '@/utils/supabaseErrorMapper'

const { showToast } = useAppToast()
const { withLoading } = useLoading()

export default defineComponent({
  name: 'Signup',
  components: { Form, Field, ErrorMessage },
  data() {
    return {
      agreedToTerms: false,
      showPassword: false,
      showRepeatPassword: false,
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
    signupSchema() {
      return object({
        username: string()
          .required(this.$t('signup.validation.usernameRequired'))
          .min(3, this.$t('signup.validation.usernameMin')),
        email: string()
          .required(this.$t('signup.validation.emailRequired'))
          .email(this.$t('signup.validation.emailInvalid')),
        password: string()
          .required(this.$t('signup.validation.passwordRequired'))
          .min(6, this.$t('signup.validation.passwordMin')),
        repeat_password: string()
          .required(this.$t('signup.validation.repeatPasswordRequired'))
          .oneOf([ref('password')], this.$t('signup.validation.passwordsMustMatch')),
      })
    },
  },
  methods: {
    async validateFormData(values: Record<string, unknown>) {
      const { username, email, password } = values as {
        username: string
        email: string
        password: string
      }

      if (!this.agreedToTerms) {
        showToast(this.$t('signup.toast.agreeToTerms'), 'warning')
        return
      }

      const { error } = await withLoading(
        () =>
          getActiveClient().auth.signUp({
            email,
            password,
            options: {
              emailRedirectTo: `${window.location.origin}/auth/callback`,
              data: {
                username: username.toLowerCase().trim(),
              },
            },
          }),
        this.$t('signup.loading'),
      )

      if (error) {
        showToast(mapSupabaseError(error.message, this.$t.bind(this)), 'error')
        return
      }

      showToast(this.$t('signup.toast.checkEmail'), 'success')
      this.$router.replace({ name: 'Login' })
    },
    getImagePath(filename: string): string {
      return new URL(`../assets/svg/${filename}`, import.meta.url).href
    },
  },
})
</script>

<style scoped></style>
