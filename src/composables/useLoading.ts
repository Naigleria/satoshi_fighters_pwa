import { useLoadingStore } from '@/stores/loading'

export function useLoading() {
  const loadingStore = useLoadingStore()

  function startLoading(message = '') {
    loadingStore.start(message)
  }

  function stopLoading() {
    loadingStore.stop()
  }

  async function withLoading<T>(fn: () => Promise<T>, message = ''): Promise<T> {
    startLoading(message)
    try {
      return await fn()
    } finally {
      stopLoading()
    }
  }

  return { startLoading, stopLoading, withLoading }
}
