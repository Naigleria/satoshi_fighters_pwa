import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { supabasePersist, supabaseSession } from '@/utils/supabase'
import { useCharacterStore } from '@/stores/character'
import type { User, Session } from '@supabase/supabase-js'

const REMEMBER_ME_KEY = 'rememberMe'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const accessToken = ref<string | null>(null)
  const refreshToken = ref<string | null>(null)
  const resendCooldown = ref(0)
  let cooldownInterval: ReturnType<typeof setInterval> | null = null
  let authUnsubscribe: (() => void) | null = null

  // Elegir el cliente activo según la preferencia guardada
  let activeClient =
    typeof localStorage !== 'undefined' && localStorage.getItem(REMEMBER_ME_KEY) === 'false'
      ? supabaseSession
      : supabasePersist

  const isAuthenticated = computed(() => !!user.value && !!accessToken.value)

  function setSession(session: Session | null) {
    user.value = session?.user ?? null
    accessToken.value = session?.access_token ?? null
    refreshToken.value = session?.refresh_token ?? null
    useCharacterStore().initFromUser(session?.user?.id ?? null)
  }

  function setupAuthListener() {
    if (authUnsubscribe) authUnsubscribe()
    const { data } = activeClient.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })
    authUnsubscribe = data.subscription.unsubscribe
  }

  async function initSession() {
    const { data } = await activeClient.auth.getSession()
    setSession(data.session)
    setupAuthListener()
  }

  async function login(email: string, password: string, rememberMe: boolean) {
    const newClient = rememberMe ? supabasePersist : supabaseSession
    if (activeClient !== newClient) {
      await activeClient.auth.signOut()
    }
    localStorage.setItem(REMEMBER_ME_KEY, String(rememberMe))
    activeClient = newClient
    const { data, error } = await activeClient.auth.signInWithPassword({ email, password })
    if (error) throw error
    setSession(data.session)
    setupAuthListener()
  }

  async function logout() {
    await activeClient.auth.signOut()
    localStorage.removeItem(REMEMBER_ME_KEY)
    setSession(null)
  }

  async function resendConfirmationEmail(email: string) {
    const { error } = await activeClient.auth.resend({ type: 'signup', email })
    if (error) throw error
    startCooldown()
  }

  async function sendPasswordResetEmail(email: string) {
    const redirectTo = `${window.location.origin}/restore-password`
    const { error } = await activeClient.auth.resetPasswordForEmail(email, { redirectTo })
    if (error) throw error
  }

  async function updatePassword(newPassword: string) {
    const { error } = await activeClient.auth.updateUser({ password: newPassword })
    if (error) throw error
  }

  function startCooldown() {
    resendCooldown.value = 60
    if (cooldownInterval) clearInterval(cooldownInterval)
    cooldownInterval = setInterval(() => {
      resendCooldown.value--
      if (resendCooldown.value <= 0 && cooldownInterval) {
        clearInterval(cooldownInterval)
        cooldownInterval = null
      }
    }, 1000)
  }

  return {
    user,
    accessToken,
    refreshToken,
    isAuthenticated,
    resendCooldown,
    initSession,
    login,
    logout,
    resendConfirmationEmail,
    sendPasswordResetEmail,
    updatePassword,
  }
})
