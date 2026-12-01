import { useToast, TYPE } from 'vue-toastification'

type ToastType = 'success' | 'error' | 'warning' | 'info' | 'default'

export function useAppToast() {
  const toast = useToast()

  function showToast(message: string, type: ToastType = 'default') {
    const typeMap: Record<ToastType, TYPE> = {
      success: TYPE.SUCCESS,
      error: TYPE.ERROR,
      warning: TYPE.WARNING,
      info: TYPE.INFO,
      default: TYPE.DEFAULT,
    }
    toast(message, { type: typeMap[type],  })
  }

  return { showToast }
}
