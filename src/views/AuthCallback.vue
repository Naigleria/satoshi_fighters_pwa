<script setup lang="ts">
import { onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { getActiveClient } from '@/utils/supabase'
import { useAppToast } from '@/composables/useAppToast'

const router = useRouter()
const { showToast } = useAppToast()
const { t } = useI18n()

const client = getActiveClient()
let handled = false

const { data } = client.auth.onAuthStateChange(async (event, session) => {
  if (handled) return
  handled = true

  if (event === 'PASSWORD_RECOVERY') {
    // Redirigir a la vista de nueva contraseña con flag de recovery
    router.replace({ name: 'RestorePassword', query: { recovery: 'true' } })
    return
  }

  if (event === 'SIGNED_IN' && session) {
    // Confirmación de email: cerrar sesión y pedir que hagan login manualmente
    await client.auth.signOut()
    showToast(t('authCallback.welcome', { email: session.user.email }), 'success')
    router.replace({ name: 'Login' })
    return
  }

  showToast(t('authCallback.error'), 'error')
  router.replace({ name: 'Login' })
})

onUnmounted(() => {
  data.subscription.unsubscribe()
})
</script>

<template>
  <div class="flex items-center justify-center min-h-screen">
    <p class="text-lg">Procesando...</p>
  </div>
</template>
