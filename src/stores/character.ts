import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getActiveClient } from '@/utils/supabase'
import { useLoading } from '@/composables/useLoading'
import { i18n } from '@/plugins/i18n'

export interface CharacterClass {
  key: string
  first_cost: number
  cost: number
}

export interface UserCharacter {
  id: string
  character_class: string
  level: number
  base_attack: number
  base_defense: number
  is_active: boolean
  unlocked_at: string
  battles_won: number
}

export interface UserProfile {
  username: string
  satoshi: number
  bank: number
  btc_address: string | null
  stamina: number
  stamina_max: number
  stamina_last_restored_at: string
  tokens: number
  tokens_max: number
  tokens_last_restored_at: string
  battles_won: number
  battles_lost: number
  safety_time_until: string | null
  needs_class_selection: boolean
}

export const useCharacterStore = defineStore('character', () => {
  const needsClassSelection = ref(false)
  const profile = ref<UserProfile | null>(null)
  const characters = ref<UserCharacter[]>([])
  const activeCharacter = ref<UserCharacter | null>(null)
  const availableClasses = ref<CharacterClass[]>([])
  let lastFetchedUserId: string | null = null

  /** Fetches profile + characters from Supabase for the given user id. */
  async function initFromUser(userId: string | null) {
    if (userId === lastFetchedUserId) return
    lastFetchedUserId = userId

    if (!userId) {
      needsClassSelection.value = false
      profile.value = null
      characters.value = []
      activeCharacter.value = null
      return
    }

    const { withLoading } = useLoading()
    const message = i18n.global.t('myCharacter.loadingData')
    await withLoading(async () => {
      const [profileResult, charactersResult, classesResult] = await Promise.all([
        getActiveClient()
          .from('profiles')
          .select(
            'username, satoshi, bank, btc_address, stamina, stamina_max, stamina_last_restored_at, tokens, tokens_max, tokens_last_restored_at, battles_won, battles_lost, safety_time_until, needs_class_selection',
          )
          .eq('id', userId)
          .maybeSingle(),
        getActiveClient()
          .from('user_characters')
          .select(
            'id, character_class, level, base_attack, base_defense, is_active, unlocked_at, battles_won',
          )
          .eq('user_id', userId),
        getActiveClient()
          .from('character_classes')
          .select('key, first_cost, cost')
          .eq('is_active', true)
          .order('first_cost')
          .order('cost'),
      ])

      if (profileResult.error) {
        console.error('[character] Error fetching profile:', profileResult.error.message)
        return
      }

      if (charactersResult.error) {
        console.error('[character] Error fetching characters:', charactersResult.error.message)
        return
      }

      if (classesResult.error) {
        console.error('[character] Error fetching character classes:', classesResult.error.message)
      }

      profile.value = profileResult.data
      characters.value = charactersResult.data ?? []
      activeCharacter.value = characters.value.find((c) => c.is_active) ?? null
      needsClassSelection.value = profileResult.data?.needs_class_selection ?? true
      availableClasses.value = classesResult.data ?? []
    }, message)
  }

  /**
   * Selects a class for the first time (free or premium) or switches active character.
   * Inserts into user_characters if not yet unlocked, sets is_active = true.
   * Deducts satoshi cost from profiles when applicable.
   */
  async function selectClass(userId: string, cls: string): Promise<void> {
    const client = getActiveClient()
    const alreadyUnlocked = characters.value.some((c) => c.character_class === cls)

    // Reactivating an already-owned class is free.
    // Unlocking for the very first time uses first_cost; subsequent unlocks use cost.
    const classInfo = availableClasses.value.find((c) => c.key === cls)
    const costToDeduct = alreadyUnlocked
      ? 0
      : needsClassSelection.value
        ? (classInfo?.first_cost ?? 0)
        : (classInfo?.cost ?? 0)

    if (!alreadyUnlocked) {
      // Deactivate current active character in DB before inserting new one
      const { error: deactivateError } = await client
        .from('user_characters')
        .update({ is_active: false })
        .eq('user_id', userId)
        .eq('is_active', true)

      if (deactivateError) throw new Error(deactivateError.message)

      // Unlock the class: insert new character row
      const { data: newChar, error: insertError } = await client
        .from('user_characters')
        .insert({ user_id: userId, character_class: cls, is_active: true })
        .select(
          'id, character_class, level, base_attack, base_defense, is_active, unlocked_at, battles_won',
        )
        .single()

      if (insertError) throw new Error(insertError.message)

      characters.value = characters.value.map((c) => ({ ...c, is_active: false }))
      characters.value.push(newChar)
      activeCharacter.value = newChar
    } else {
      // Switch to already unlocked class
      const { error: updateError } = await client
        .from('user_characters')
        .update({ is_active: false })
        .eq('user_id', userId)
        .eq('is_active', true)

      if (updateError) throw new Error(updateError.message)

      const { error: activateError } = await client
        .from('user_characters')
        .update({ is_active: true })
        .eq('user_id', userId)
        .eq('character_class', cls)

      if (activateError) throw new Error(activateError.message)

      characters.value = characters.value.map((c) => ({
        ...c,
        is_active: c.character_class === cls,
      }))
      activeCharacter.value = characters.value.find((c) => c.character_class === cls) ?? null
    }

    // Build a single profiles update: deduct satoshi and/or clear needs_class_selection
    const profileUpdates: Record<string, unknown> = {}
    if (costToDeduct > 0 && profile.value) {
      profileUpdates.satoshi = profile.value.satoshi - costToDeduct
    }
    if (needsClassSelection.value) {
      profileUpdates.needs_class_selection = false
    }

    if (Object.keys(profileUpdates).length > 0) {
      const { error } = await client.from('profiles').update(profileUpdates).eq('id', userId)
      if (error) throw new Error(error.message)

      if (profileUpdates.satoshi !== undefined && profile.value) {
        profile.value = { ...profile.value, satoshi: profileUpdates.satoshi as number }
      }
      if (profileUpdates.needs_class_selection !== undefined) {
        needsClassSelection.value = false
      }
    }
  }

  return {
    needsClassSelection,
    profile,
    characters,
    activeCharacter,
    availableClasses,
    initFromUser,
    selectClass,
  }
})
