import { createI18n } from 'vue-i18n'
import en from '@/locales/en.json'
import es from '@/locales/es.json'

const savedLocale = (typeof localStorage !== 'undefined' && localStorage.getItem('locale')) || 'en'

export const i18n = createI18n({
  legacy: true,
  locale: savedLocale,
  fallbackLocale: 'en',
  messages: { en, es },
})
