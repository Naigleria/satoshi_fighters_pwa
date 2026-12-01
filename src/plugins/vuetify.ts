import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'

const THEME_KEY = 'appTheme'
const savedTheme = typeof localStorage !== 'undefined' ? localStorage.getItem(THEME_KEY) : null
const defaultTheme =
  savedTheme ??
  (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light')

export const vuetify = createVuetify({
  icons: {
    defaultSet: 'mdi',
  },
  theme: {
    defaultTheme,
  },
})
