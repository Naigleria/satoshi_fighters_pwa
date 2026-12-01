import { ref } from 'vue'
import { getActiveClient } from '@/utils/supabase'
import { showRewardedAd } from '@/utils/adsbitvex'
import { useCharacterStore } from '@/stores/character'
import { useAppToast } from '@/composables/useAppToast'
import { useI18n } from 'vue-i18n'

// Minimum seconds the backend requires between preparing and claiming the reward
// (MIN_ELAPSED_SECONDS in the claim-stamina edge function). It matches the length of
// the AdsBitvex reward ad (15s), which is rendered and managed entirely by their SDK.
const VERIFY_WINDOW_SECONDS = 15
// Extra attempts allowed if the backend still answers "too_soon" (clock skew, short creative)
const MAX_CLAIM_ATTEMPTS = 3

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function useStaminaReward() {
  const { t } = useI18n()
  const { showToast } = useAppToast()
  const characterStore = useCharacterStore()

  /** Drives the "Get more stamina" button loading state for the whole ad + claim flow */
  const preparing = ref(false)

  async function claimReward(token: string): Promise<void> {
    for (let attempt = 1; attempt <= MAX_CLAIM_ATTEMPTS; attempt++) {
      const { data, error } = await getActiveClient().functions.invoke('claim-stamina', {
        body: { token },
      })
      if (error) throw error

      if (data?.error === 'too_soon') {
        // The ad finished slightly before the backend window closed: wait and retry.
        const waitSeconds = Math.max(1, Math.ceil(Number(data.wait_seconds ?? 1)))
        await sleep(waitSeconds * 1000 + 250)
        continue
      }
      if (data?.error === 'stamina_full') {
        showToast(t('staminaAd.errors.staminaFull'), 'warning')
        return
      }
      if (data?.error || data?.new_stamina === undefined) {
        showToast(t('staminaAd.errors.claimFailed'), 'error')
        return
      }

      if (characterStore.profile) {
        characterStore.profile = { ...characterStore.profile, stamina: data.new_stamina }
      }
      showToast(t('staminaAd.success'), 'success')
      return
    }

    // Retries exhausted: the pending reward stays unclaimed and expires on its own.
    console.warn('[useStaminaReward] claim rejected as too_soon after all retries')
    showToast(t('staminaAd.errors.claimFailed'), 'error')
  }

  async function startAdFlow(): Promise<void> {
    if (preparing.value) return
    preparing.value = true

    try {
      const { data, error } = await getActiveClient().functions.invoke('prepare-stamina')
      if (error) throw error

      if (data?.error === 'stamina_full') {
        showToast(t('staminaAd.errors.staminaFull'), 'info')
        return
      }
      if (data?.error === 'cooldown_active') {
        showToast(t('staminaAd.errors.cooldown', { minutes: data.cooldown_minutes }), 'warning')
        return
      }
      if (data?.error || !data?.token) {
        showToast(t('staminaAd.errors.prepareFailed'), 'error')
        return
      }

      // AdsBitvex renders and manages the whole full-screen reward ad (creative, 15s
      // countdown and its own close button). We only await the Promise it returns: it
      // resolves once the user watched the ad and rejects when there is no fill.
      try {
        await showRewardedAd()
      } catch (adError) {
        console.warn('[useStaminaReward] AdsBitvex reward ad unavailable:', adError)
        showToast(t('staminaAd.errors.adUnavailable'), 'error')
        return
      }

      // The token was created before the ad started, so the backend window may already be
      // covered. Wait only for the missing seconds (if any) and then claim the reward.
      const createdMs = data.created_at ? new Date(data.created_at).getTime() : Date.now()
      const elapsedSeconds = (Date.now() - createdMs) / 1000
      const remainingMs = Math.ceil(VERIFY_WINDOW_SECONDS - elapsedSeconds) * 1000
      if (remainingMs > 0) await sleep(remainingMs)

      try {
        await claimReward(data.token)
      } catch (claimError) {
        console.error('[useStaminaReward] claim error:', claimError)
        showToast(t('staminaAd.errors.claimFailed'), 'error')
      }
    } catch (err) {
      console.error('[useStaminaReward] startAdFlow error:', err)
      showToast(t('staminaAd.errors.prepareFailed'), 'error')
    } finally {
      preparing.value = false
    }
  }

  return {
    preparing,
    startAdFlow,
  }
}
