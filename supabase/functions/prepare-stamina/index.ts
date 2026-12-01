// @ts-nocheck
// Supabase Edge Function: prepare-stamina
// Deploy with: supabase functions deploy prepare-stamina
// Or paste directly in Supabase Dashboard > Edge Functions

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const MIN_BETWEEN_CLAIMS_MINUTES = 5
// Must match MIN_ELAPSED_SECONDS in claim-stamina (and the AdsBitvex reward ad length)
const AD_WINDOW_SECONDS = 15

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

  // Get current stamina
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('stamina, stamina_max')
    .eq('id', user.id)
    .single()

  if (profileError || !profile) return json({ error: 'profile_not_found' }, 404)
  if (profile.stamina >= profile.stamina_max) return json({ error: 'stamina_full' }, 400)

  // Check cooldown: reject if a stamina reward was claimed in the last N minutes
  const cooldownSince = new Date(Date.now() - MIN_BETWEEN_CLAIMS_MINUTES * 60 * 1000).toISOString()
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

  // Delete expired unclaimed rewards for this user before creating a new one
  await supabase
    .from('pending_rewards')
    .delete()
    .eq('user_id', user.id)
    .eq('reward_type', 'stamina')
    .is('claimed_at', null)
    .lt('expires_at', new Date().toISOString())

  // Return existing active pending reward only if it's still within the ad window
  // (i.e. the user refreshed mid-countdown). If the token is already past the ad window
  // the user abandoned it and must start fresh — delete it and fall through to create a new one.
  const { data: existing } = await supabase
    .from('pending_rewards')
    .select('id, expires_at, created_at')
    .eq('user_id', user.id)
    .eq('reward_type', 'stamina')
    .is('claimed_at', null)
    .maybeSingle()

  if (existing) {
    const elapsedSeconds = (Date.now() - new Date(existing.created_at).getTime()) / 1000
    if (elapsedSeconds < AD_WINDOW_SECONDS) {
      // Token still within ad window — return it so the frontend can resume the countdown
      return json({
        token: existing.id,
        expires_at: existing.expires_at,
        created_at: existing.created_at,
      })
    }
    // Token has passed the ad window without being claimed (user cancelled/left).
    // Delete it so a fresh one is created below, forcing a full new countdown.
    await supabase.from('pending_rewards').delete().eq('id', existing.id)
  }

  // Create new pending reward (expires in 10 minutes)
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString()
  const { data: reward, error: insertError } = await supabase
    .from('pending_rewards')
    .insert({ user_id: user.id, reward_type: 'stamina', expires_at: expiresAt })
    .select('id, expires_at, created_at')
    .single()

  if (insertError || !reward) return json({ error: 'create_failed' }, 500)

  return json({ token: reward.id, expires_at: reward.expires_at, created_at: reward.created_at })
})
