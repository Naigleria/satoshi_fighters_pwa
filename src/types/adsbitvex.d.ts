// Global type declarations for the AdsBitvex rewarded-ads SDK.
// Docs: https://adsbitvex.com/?page=docs
//
// The SDK is loaded from:
//   https://sdk.adsbitvex.com/functions/v1/ad-script?appid=YOUR_APP_ID
// and exposes:
//   window.showadsbitvex()      -> reward ad (15s countdown, resolves when the user finishes it)
//   window.showadsbitvex_init() -> optional short interstitial

export {}

declare global {
  interface Window {
    /**
     * Shows a full-screen AdsBitvex reward ad.
     * Resolves once the user watched (and closed) the whole ad.
     * Rejects when no ad is available or on error.
     */
    showadsbitvex?: () => Promise<void>

    /** Shows the optional shorter "init" interstitial ad. */
    showadsbitvex_init?: () => Promise<void>
  }
}
