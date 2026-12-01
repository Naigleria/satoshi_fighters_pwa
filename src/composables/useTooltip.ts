import { reactive } from 'vue'

/**
 * Composable para gestionar tooltips con cierre automático.
 * @param count     Número de tooltips a gestionar (índices 0..count-1)
 * @param duration  Milisegundos antes de cerrarse automáticamente (default 5000)
 */
export function useTooltip(count: number = 5, duration: number = 5000) {
  const boolsTooltip = reactive<boolean[]>(Array(count).fill(false))

  function openTooltip(index: number, customDuration?: number): void {
    boolsTooltip[index] = true
    setTimeout(() => {
      boolsTooltip[index] = false
    }, customDuration ?? duration)
  }

  return { boolsTooltip, openTooltip }
}
