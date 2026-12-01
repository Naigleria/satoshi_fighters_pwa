// @ts-nocheck
// Supabase Edge Function: claim-stamina
// Deploy with: supabase functions deploy claim-stamina
// Or paste directly in Supabase Dashboard > Edge Functions

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

// Minimum seconds between preparing the reward and claiming it. Must match the AdsBitvex
// reward ad length (15s) and VERIFY_WINDOW_SECONDS in src/composables/useStaminaReward.ts
const MIN_ELAPSED_SECONDS = 15
// Minimum minutes between successful claims
const MIN_BETWEEN_CLAIMS_MINUTES = 5

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
  })
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS_HEADERS })

  const authHeader = req.headers.get('Authorization')
  if (!authHeader) return json({ error: 'unauthorized' }, 401)

  let token: string | undefined
  try {
    const body = await req.json()
    token = body?.token
  } catch {
    return json({ error: 'invalid_body' }, 400)
  }
  if (!token) return json({ error: 'token_required' }, 400)

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  )

  // Validate JWT and get authenticated user
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''))
  if (authError || !user) return json({ error: 'unauthorized' }, 401)

  // Fetch the pending reward
  const { data: reward, error: rewardError } = await supabase
    .from('pending_rewards')
    .select('id, user_id, reward_type, created_at, expires_at, claimed_at')
    .eq('id', token)
    .maybeSingle()

  if (rewardError || !reward) return json({ error: 'invalid_token' }, 400)

  // Security checks
  if (reward.user_id !== user.id) return json({ error: 'invalid_token' }, 400)
  if (reward.claimed_at) return json({ error: 'already_claimed' }, 400)

  const now = new Date()
  if (new Date(reward.expires_at) < now) return json({ error: 'token_expired' }, 400)

  // Enforce minimum elapsed time to ensure the user was present during the ad
  const elapsedSeconds = (now.getTime() - new Date(reward.created_at).getTime()) / 1000
  if (elapsedSeconds < MIN_ELAPSED_SECONDS) {
    return json(
      { error: 'too_soon', wait_seconds: Math.ceil(MIN_ELAPSED_SECONDS - elapsedSeconds) },
      400,
    )
  }

  // Check cooldown between claims
  const cooldownSince = new Date(
    now.getTime() - MIN_BETWEEN_CLAIMS_MINUTES * 60 * 1000,
  ).toISOString()
  const { data: recentClaim } = await supabase
    .from('pending_rewards')
    .select('id')
    .eq('user_id', user.id)
    .eq('reward_type', 'stamina')
    .not('claimed_at', 'is', null)
    .gte('claimed_at', cooldownSince)
    .limit(1)
    .maybeSingle()

  if (recentClaim) {
    return json({ error: 'cooldown_active', cooldown_minutes: MIN_BETWEEN_CLAIMS_MINUTES }, 429)
  }

  // Get current stamina
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('stamina, stamina_max')
    .eq('id', user.id)
    .single()

  if (profileError || !profile) return json({ error: 'profile_not_found' }, 404)
  if (profile.stamina >= profile.stamina_max) return json({ error: 'stamina_full' }, 400)

  // Mark reward as claimed atomically before updating stamina (prevents double-spend)
  const { error: claimError } = await supabase
    .from('pending_rewards')
    .update({ claimed_at: now.toISOString() })
    .eq('id', token)
    .is('claimed_at', null) // Extra guard against race conditions

  if (claimError) return json({ error: 'claim_failed' }, 500)

  // Grant +1 stamina
  const newStamina = profile.stamina + 1
  const { error: updateError } = await supabase
    .from('profiles')
    .update({ stamina: newStamina, stamina_last_restored_at: now.toISOString() })
    .eq('id', user.id)

  if (updateError) {
    // Rollback: unclaim the reward so the user can retry
    await supabase.from('pending_rewards').update({ claimed_at: null }).eq('id', token)
    return json({ error: 'update_failed' }, 500)
  }

  return json({ new_stamina: newStamina })
})
