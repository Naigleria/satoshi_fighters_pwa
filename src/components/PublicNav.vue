<template>
  <header class="bg-[#0a0500] border-b border-[#3d2600]">
    <div
      class="max-w-[900px] mx-auto px-6 py-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2"
    >
      <router-link :to="{ name: 'Landing' }" class="flex items-center gap-2 no-underline">
        <span class="text-xl">⚔️</span>
        <span class="font-black text-amber-500 text-lg">Satoshi Fighters</span>
      </router-link>

      <nav class="flex flex-wrap items-center gap-x-3 gap-y-0.5">
        <router-link
          v-for="link in links"
          :key="link.name"
          :to="{ name: link.name }"
          class="text-xs text-[#d6b87a] no-underline hover:text-amber-400 py-0.5"
          active-class="text-amber-400 font-semibold"
        >
          {{ $t(link.label) }}
        </router-link>
        <LanguageSelector :amber-filled="true" />
      </nav>
    </div>
  </header>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import LanguageSelector from '@/components/LanguageSelector.vue'

export default defineComponent({
  name: 'PublicNav',
  components: { LanguageSelector },
  setup() {
    const links = [
      { name: 'Guide', label: 'landing.footer.guide' },
      { name: 'Blog', label: 'landing.footer.blog' },
      { name: 'About', label: 'landing.footer.about' },
      { name: 'Contact', label: 'landing.footer.contact' },
      { name: 'Privacy', label: 'landing.footer.privacy' },
      { name: 'Terms', label: 'landing.footer.terms' },
    ]
    return { links }
  },
})
</script>
