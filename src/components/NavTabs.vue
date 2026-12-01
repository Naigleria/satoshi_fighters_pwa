<template>
  <div class="!bg-[var(--color-sand-replace)] border-b-8 border-amber-900">
    <!-- Tabs en pantallas medianas y grandes -->
    <v-tabs
      v-if="!$vuetify.display.xs"
      :model-value="activeTab"
      background-color="transparent"
      class="!bg-[var(--color-sand-replace)] text-black !min-h-0"
      show-arrows
      @update:model-value="$emit('update:modelValue', $event as string)"
    >
      <v-tab
        v-for="item in items"
        :key="item.value"
        :value="item.value"
        :to="{ name: item.route }"
        class="!px-4 !py-3 !text-sm !min-w-0 !normal-case"
      >
        {{ item.title }}
      </v-tab>
    </v-tabs>

    <!-- V-select en pantallas pequeñas (xs) -->
    <v-select
      v-else
      :model-value="activeTab"
      :items="items"
      item-title="title"
      density="compact"
      hide-details
      class=" mx-2 my-2 text-black rounded-md border-3 border-amber-900"
      menu-icon="mdi-chevron-down"
      :item-props="itemProps"
      @update:model-value="onSelectChange"
    ></v-select>
  </div>
</template>

<style scoped>
:deep(.v-select .v-field__input input) {
  @apply opacity-0 absolute pointer-events-none;
}
:deep(.v-select .v-select__selection) {
  padding-left: 0.5rem;
}
</style>

<script lang="ts">
import { defineComponent } from 'vue'
import { useRouter, useRoute } from 'vue-router'
export default defineComponent({
  name: 'NavTabs',
  props: {
    modelValue: { type: String as () => string | null, default: null },
  },
  emits: ['update:modelValue'],
  setup() {
    const router = useRouter()
    const route = useRoute()
    return { router, route }
  },
  computed: {
    activeTab(): string | null {
      const item = this.items.find((i) => i.route === (this.route.name as string))
      return item ? item.value : null
    },
    items(): { title: string; value: string; route: string }[] {
      return [
        { title: this.$t('navTabs.theArena'), value: 'theArena', route: 'TheArena' },
        { title: this.$t('navTabs.character'), value: 'character', route: 'MyCharacter' },
        { title: this.$t('navTabs.recentBattles'), value: 'recentBattles', route: 'RecentBattles' },
        { title: this.$t('navTabs.bank'), value: 'bank', route: 'Bank' },
        { title: this.$t('navTabs.settings'), value: 'settings', route: 'Settings' },
      ]
    },
  },
  methods: {
    itemProps(item: { title: string; value: string; route: string }) {
      return {
        class: 'pl-2 !text-black !bg-sand-replace',
      }
    },
    onSelectChange(value: string) {
      this.$emit('update:modelValue', value)
      const item = this.items.find((i) => i.value === value)
      if (item) this.router.push({ name: item.route })
    },
  },
})
</script>
