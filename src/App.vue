<template>
  <v-app>
    <v-main>
      <router-view />
    </v-main>
    <LoadingDialog />
  </v-app>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useAuthStore } from '@/stores/auth'
import LoadingDialog from '@/components/LoadingDialog.vue'

export default defineComponent({
  name: 'App',
  components: { LoadingDialog },

  async created() {
    const authStore = useAuthStore()
    await authStore.initSession()
  },
})
</script>
