import { ref } from 'vue'
import { defineStore } from 'pinia'
import { i18n } from '@/plugins/i18n'

export const useLocaleStore = defineStore('locale', () => {
  // `localStorage` no existe durante el SSR — usar una guarda para que el
  // renderizado en servidor (vite-ssg) no falle y genere contenido estático.
  const locale = ref<string>(
    typeof localStorage !== 'undefined' ? localStorage.getItem('locale') || 'en' : 'en',
  )

  function setLocale(lang: string) {
    locale.value = lang
    ;(i18n.global as { locale: string }).locale = lang
    if (typeof localStorage !== 'undefined') localStorage.setItem('locale', lang)
  }

  return { locale, setLocale }
})
