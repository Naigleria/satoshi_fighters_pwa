import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useLoadingStore = defineStore('loading', () => {
  const isLoading = ref(false)
  const message = ref('')

  function start(msg = '') {
    message.value = msg
    isLoading.value = true
  }

  function stop() {
    isLoading.value = false
    message.value = ''
  }

  return { isLoading, message, start, stop }
})
