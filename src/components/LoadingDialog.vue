<template>
  <v-overlay
    :model-value="loadingStore.isLoading"
    class="d-flex align-center justify-center"
    persistent
    :z-index="9999"
  >
    <div class="flex flex-col items-center gap-3 bg-white rounded-xl px-8 py-6 shadow-xl min-w-[180px]">
      <v-progress-circular indeterminate color="primary" size="48" width="4" />
      <span v-if="loadingStore.message" class="text-sm text-gray-700 text-center">
        {{ loadingStore.message }}
      </span>
    </div>
  </v-overlay>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { mapStores } from 'pinia'
import { useLoadingStore } from '@/stores/loading'

export default defineComponent({
  name: 'LoadingDialog',
  computed: {
    ...mapStores(useLoadingStore),
  },
})
</script>
