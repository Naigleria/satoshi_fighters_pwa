import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY

// Safe storage fallback for SSG/SSR build environments where browser storage is unavailable
const safeStorage = (store: 'localStorage' | 'sessionStorage'): Storage => {
  if (typeof window !== 'undefined') return window[store]
  return {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {},
    clear: () => {},
    length: 0,
    key: () => null,
  }
}

/** Sesión persistente: sobrevive al cierre del navegador (localStorage) */
export const supabasePersist = createClient(supabaseUrl, supabaseKey, {
  auth: { storage: safeStorage('localStorage'), persistSession: true },
})

/** Sesión temporal: se destruye al cerrar el navegador (sessionStorage) */
export const supabaseSession = createClient(supabaseUrl, supabaseKey, {
  auth: { storage: safeStorage('sessionStorage'), persistSession: true },
})

/**
 * Returns the active Supabase client matching the one used for authentication.
 * Must be used for all authenticated queries to ensure RLS works correctly.
 */
export function getActiveClient() {
  return safeStorage('localStorage').getItem('rememberMe') === 'false'
    ? supabaseSession
    : supabasePersist
}
