<template>
  <v-row no-gutters class="!bg-sand-replace border-b-8 border-t-0  border-amber-900">
    <v-col cols="auto" class="flex flex-row items-center gap-1 px-2 border-t-8 border-amber-900">
      <span class="text-black">{{ $t('statsBar.level') }}:</span>
      <span class="text-black font-bold">{{ level }}</span>
    </v-col>
    <div class="flex flex-col">
      <div class="w-px h-2 bg-amber-900"></div>
      <div class="h-full w-px bg-amber-900"></div>
    </div>
    <v-col cols="auto" class="flex flex-row items-center gap-1 px-2 border-t-8 border-amber-900">
      <span class="text-black">{{ $t('statsBar.class') }}:</span>
      <span class="text-black font-bold">{{ characterClass ? $t(`chooseClassModal.${characterClass.toLowerCase()}`) : '' }}</span>
      <img :src="getClassImage(characterClass)" class="ml-1 h-9 w-9" />
    </v-col>
    <div class="flex flex-col">
      <div class="w-px h-2 bg-amber-900"></div>
      <div class="h-full w-px bg-amber-900"></div>
    </div>
    <v-col cols="auto" class="flex flex-row items-center gap-1 px-2 border-t-8 border-amber-900">
      <img :src="getImagePath('attack.svg')" class="h-8 w-8" />
      <span class="text-black font-bold">{{ attack }}</span>
    </v-col>
    <div class="flex flex-col">
      <div class="w-px h-2 bg-amber-900"></div>
      <div class="h-full w-px bg-amber-900"></div>
    </div>
    <v-col cols="auto" class="flex flex-row items-center gap-1 pr-1 border-t-8  border-amber-900">
      <img :src="getImagePath('defense.svg')" class="h-11 w-11" />
      <span class="text-black font-bold">{{ defense }}</span>
    </v-col>
    <div class="flex flex-col">
      <div class="w-px h-2 bg-amber-900"></div>
      <div class="h-full w-px bg-amber-900"></div>
    </div>
    <v-col cols="auto" class="flex flex-row items-center gap-1 px-2 border-t-8 border-amber-900">
      <span class="text-black">{{ $t('statsBar.stamina') }}:</span>
      <span class="text-black font-bold">{{ stamina }}</span>
    </v-col>
    <div class="flex flex-col">
      <div class="w-px h-2 bg-amber-900"></div>
      <div class="h-full w-px bg-amber-900"></div>
    </div>
    <v-col cols="auto" class="flex flex-row items-center gap-1 px-2 border-t-8 border-amber-900">
      <span class="text-black">{{ $t('statsBar.tokens') }}:</span>
      <span class="text-black font-bold">{{ tokens }}</span>
    </v-col>
    <div class="flex flex-col">
      <div class="w-px h-2 bg-amber-900"></div>
      <div class="h-full w-px bg-amber-900"></div>
    </div>
    <v-col cols="auto" class="flex flex-row  items-center gap-1 px-2 border-t-8 border-amber-900">
      <span class="text-black">{{ $t('statsBar.satoshi') }}:</span>
      <span class="font-bold" style="color: var(--color-green-button)">{{ satoshi }}</span>
    </v-col>

    <div class="flex flex-col">
      <div class="w-px h-2 bg-amber-900"></div>
      <div class="h-full w-px bg-amber-900"></div>
    </div>
    <v-spacer v-if="isMobileOS" class="border-t-8 border-amber-900"></v-spacer>
    <v-col cols="auto" class="flex flex-row items-center gap-1 px-2 border-t-8 border-amber-900">
      <span class="text-black">{{ $t('statsBar.bank') }}:</span>
      <span class="font-bold" style="color: var(--color-green-button)">{{ bank }}</span>
    </v-col>
    <div class="flex flex-col">
      <div class="w-px h-2 bg-amber-900"></div>
      <div class="h-full w-px bg-amber-900"></div>
    </div>
    <v-spacer class="border-t-8 border-amber-900"></v-spacer>
  </v-row>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'StatsBar',
  setup() {
    const isMobileOS = /android|iphone|ipad|ipod/i.test(navigator.userAgent)
    return { isMobileOS }
  },
  props: {
    level: { type: Number, default: 0 },
    characterClass: { type: String, default: 'Thief' },
    attack: { type: Number, default: 0 },
    defense: { type: Number, default: 0 },
    stamina: { type: String, default: '0/0' },
    tokens: { type: String, default: '0/0' },
    satoshi: { type: Number, default: 0 },
    bank: { type: Number, default: 0 },
  },
  methods: {
    getImagePath(filename: string): string {
      return new URL(`../assets/svg/${filename}`, import.meta.url).href
    },
    getClassImage(characterClass: string): string {
      // 'merchant' SVG file has a typo in the filename
      const filename = characterClass.toLowerCase() === 'merchant' ? 'merchand.svg' : `${characterClass.toLowerCase()}.svg`
      return this.getImagePath(filename)
    },
  },
})
</script>
