/**
 * Maps known Supabase error messages to i18n keys.
 * Keys are matched as substrings (case-insensitive) against the Supabase error message.
 */
const ERROR_MAP: Array<{ match: string; key: string }> = [
  { match: 'invalid login credentials', key: 'supabaseErrors.invalidCredentials' },
  { match: 'email not confirmed', key: 'supabaseErrors.emailNotConfirmed' },
  { match: 'user already registered', key: 'supabaseErrors.userAlreadyRegistered' },
  { match: 'email already in use', key: 'supabaseErrors.userAlreadyRegistered' },
  { match: 'password should be at least', key: 'supabaseErrors.passwordTooShort' },
  { match: 'token has expired', key: 'supabaseErrors.tokenExpired' },
  { match: 'token is invalid', key: 'supabaseErrors.tokenExpired' },
  { match: 'email rate limit exceeded', key: 'supabaseErrors.emailRateLimit' },
  { match: 'for security purposes, you can only request this after', key: 'supabaseErrors.rateLimitCooldown' },
  { match: 'signup is disabled', key: 'supabaseErrors.signupDisabled' },
  { match: 'email link is invalid or has expired', key: 'supabaseErrors.tokenExpired' },
  { match: 'new password should be different', key: 'supabaseErrors.samePassword' },
  { match: 'network', key: 'supabaseErrors.networkError' },
]

export function mapSupabaseError(message: string, t: (key: string) => string): string {
  const lower = message.toLowerCase()
  const found = ERROR_MAP.find((entry) => lower.includes(entry.match))
  return found ? t(found.key) : message
}
