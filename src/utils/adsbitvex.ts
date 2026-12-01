// AdsBitvex rewarded-ads helper.
// Docs: https://adsbitvex.com/?page=docs
//
// Documented integration:
//   1. <script src="https://sdk.adsbitvex.com/functions/v1/ad-script?appid=APP_ID">
//   2. window.showadsbitvex().then(...)  -> resolves after the user finishes the 15s reward ad
//
// The script is injected on demand (instead of hardcoding it in index.html) so that:
//   - the public/SEO pages never load a third-party ad script,
//   - the app keeps working when VITE_ADSBITVEX_APP_ID is not configured,
//   - the same helper can be reused by any other flow (arena tokens, etc.).

const SDK_BASE_URL = 'https://sdk.adsbitvex.com/functions/v1/ad-script'
const SCRIPT_ELEMENT_ID = 'adsbitvex-sdk'
const SCRIPT_LOAD_TIMEOUT_MS = 10_000
const SDK_READY_TIMEOUT_MS = 5_000
/** Safety net: never leave the "Get more stamina" button stuck in a loading state. */
const REWARD_AD_TIMEOUT_MS = 180_000

/** App ID configured for this deployment (Dashboard -> My Apps -> App ID). */
export function getAdsBitvexAppId(): string {
  const appId = import.meta.env.VITE_ADSBITVEX_APP_ID
  return typeof appId === 'string' ? appId.trim() : ''
}

export function isAdsBitvexConfigured(): boolean {
  return getAdsBitvexAppId().length > 0
}

/** True when the SDK is loaded and ready to show rewarded ads. */
export function isAdsBitvexReady(): boolean {
  return typeof window !== 'undefined' && typeof window.showadsbitvex === 'function'
}

let scriptPromise: Promise<void> | null = null

/** Injects the AdsBitvex SDK script once and resolves when it has loaded. */
export function loadAdsBitvex(): Promise<void> {
  if (scriptPromise) return scriptPromise

  scriptPromise = new Promise<void>((resolve, reject) => {
    if (typeof document === 'undefined' || typeof window === 'undefined') {
      reject(new Error('adsbitvex_unavailable_server'))
      return
    }
    if (isAdsBitvexReady()) {
      resolve()
      return
    }
    if (!isAdsBitvexConfigured()) {
      reject(new Error('adsbitvex_not_configured'))
      return
    }

    let timeoutId: ReturnType<typeof setTimeout> | null = null
    const finish = (action: () => void) => {
      if (timeoutId !== null) clearTimeout(timeoutId)
      action()
    }

    // Reuse the tag if a previous attempt already injected it (retry after failure).
    const existing = document.getElementById(SCRIPT_ELEMENT_ID) as HTMLScriptElement | null
    const script = existing ?? document.createElement('script')

    if (!existing) {
      script.id = SCRIPT_ELEMENT_ID
      script.async = true
      script.src = `${SDK_BASE_URL}?appid=${encodeURIComponent(getAdsBitvexAppId())}`
    }

    timeoutId = setTimeout(
      () => finish(() => reject(new Error('adsbitvex_load_timeout'))),
      SCRIPT_LOAD_TIMEOUT_MS,
    )

    script.addEventListener('load', () => finish(resolve))
    script.addEventListener('error', () => finish(() => reject(new Error('adsbitvex_load_failed'))))

    if (!existing) document.head.appendChild(script)
  })

  // Do not cache a failure forever: a later attempt (e.g. flaky network) can retry.
  scriptPromise.catch(() => {
    scriptPromise = null
  })

  return scriptPromise
}

async function waitForSdkFunction(timeoutMs: number): Promise<void> {
  const deadline = Date.now() + timeoutMs
  while (!isAdsBitvexReady()) {
    if (Date.now() > deadline) throw new Error('adsbitvex_function_missing')
    await new Promise((resolve) => setTimeout(resolve, 100))
  }
}

function withTimeout<T>(promise: Promise<T>, timeoutMs: number, message: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timeoutId = setTimeout(() => reject(new Error(message)), timeoutMs)
    promise.then(
      (value) => {
        clearTimeout(timeoutId)
        resolve(value)
      },
      (error: unknown) => {
        clearTimeout(timeoutId)
        reject(error instanceof Error ? error : new Error(String(error)))
      },
    )
  })
}

/**
 * Shows a full-screen AdsBitvex reward ad.
 * Resolves only after the user watched the whole ad; rejects when no ad could be shown
 * (not configured, script blocked, no fill, network error...).
 */
export async function showRewardedAd(): Promise<void> {
  await loadAdsBitvex()
  await waitForSdkFunction(SDK_READY_TIMEOUT_MS)

  const showAd = window.showadsbitvex
  if (typeof showAd !== 'function') throw new Error('adsbitvex_function_missing')

  await withTimeout(showAd.call(window), REWARD_AD_TIMEOUT_MS, 'adsbitvex_ad_timeout')
}
