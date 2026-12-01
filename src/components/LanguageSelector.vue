<template>
  <div>
    <button
      type="button"
      @click="sheet = true"
      :class="[
        'flex mx-2 items-center gap-1 text-sm font-medium',
        amberFilled
          ? 'bg-[#FFA000] text-black px-3 py-2 rounded-lg hover:bg-[#FF8F00] font-semibold'
          : blackHover
            ? 'text-gray-600 hover:!text-black dark:!text-black dark:hover:!text-black'
            : 'text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white',
      ]"
    >
      <span>{{ currentFlag }} {{ currentLabel }}</span>
      <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
      </svg>
    </button>

    <v-bottom-sheet v-model="sheet">
      <v-card rounded="t-xl">
        <v-card-title class="text-center pt-5 pb-2 text-base font-semibold">
          {{ $t('language.label') }}
        </v-card-title>
        <v-list class="pb-4">
          <v-list-item
            v-for="lang in languages"
            :key="lang.value"
            :title="lang.label"
            :prepend-avatar="lang.flag"
            :active="locale === lang.value"
            active-color="primary"
            rounded="lg"
            class="mx-2"
            @click="selectLocale(lang.value)"
          >
            <template #prepend>
              <span class="text-2xl mr-3">{{ lang.flag }}</span>
            </template>
            <template #append>
              <v-icon v-if="locale === lang.value" color="primary">mdi-check</v-icon>
            </template>
          </v-list-item>
        </v-list>
      </v-card>
    </v-bottom-sheet>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed } from 'vue'
import { useLocaleStore } from '@/stores/locale'

export default defineComponent({
  name: 'LanguageSelector',
  props: {
    blackHover: { type: Boolean, default: false },
    amberFilled: { type: Boolean, default: false },
  },
  setup() {
    const localeStore = useLocaleStore()
    const sheet = ref(false)

    const languages = [
      { value: 'en', label: 'English', flag: '🇬🇧' },
      { value: 'es', label: 'Español', flag: '🇪🇸' },
    ]

    const locale = computed(() => localeStore.locale)

    const currentLabel = computed(
      () => languages.find((l) => l.value === locale.value)?.label ?? 'English',
    )
    const currentFlag = computed(
      () => languages.find((l) => l.value === locale.value)?.flag ?? '�🇧',
    )

    function selectLocale(lang: string) {
      localeStore.setLocale(lang)
      sheet.value = false
    }

    return { sheet, languages, locale, currentLabel, currentFlag, selectLocale }
  },
})
</script>
