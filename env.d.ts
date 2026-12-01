/// <reference types="vite/client" />

declare module 'vuetify/styles' {}

interface ImportMetaEnv {
  /** AdsBitvex App ID (rewarded ads). Empty/unset disables the AdsBitvex flow. */
  readonly VITE_ADSBITVEX_APP_ID?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
