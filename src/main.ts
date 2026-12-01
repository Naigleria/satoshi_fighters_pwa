import { ViteSSG } from 'vite-ssg'
import { createPinia } from 'pinia'
import { vuetify } from './plugins/vuetify'
import Toast, { POSITION } from 'vue-toastification'
import 'vue-toastification/dist/index.css'
import { i18n } from './plugins/i18n'

import './assets/main.css'

import App from './App.vue'
import { routes } from './router'

export const createApp = ViteSSG(
  App,
  { routes, base: import.meta.env.BASE_URL },
  ({ app, isClient }) => {
    app.use(createPinia())
    app.use(vuetify)
    if (isClient) {
      app.use(Toast, { position: POSITION.TOP_CENTER, timeout: 5000 })
    }
    app.use(i18n)
  },
)
