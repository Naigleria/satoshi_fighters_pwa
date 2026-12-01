<template>
  <v-dialog
    :model-value="modelValue"
    max-width="560"
    :persistent="isFirstSelection"
    @update:model-value="$emit('update:modelValue', $event)"
  >
    <v-card class="!bg-sand-replace">
      <v-card-title class="text-xl text-black font-bold pt-4 px-4">
        {{ $t('chooseClassModal.title') }}
      </v-card-title>

      <v-divider class="mx-2 my-2 !border-amber-900 !border-t-[1px] opacity-100"></v-divider>

      <v-card-text class="px-4 pt-3 pb-2">
        <p class="text-sm text-black text-justify mb-4">{{ $t('chooseClassModal.description') }}</p>

        <v-table density="compact" class="border !border-gray-700">
          <thead>
            <tr class="!bg-sand-replace">
              <th class="!font-bold text-center text-black !border-b !border-gray-700">
                {{ $t('chooseClassModal.className') }}
              </th>
              <th class="!font-bold text-center text-black !border-b !border-gray-700">
                {{ $t('chooseClassModal.bonus') }}
              </th>
              <th class="!font-bold text-center text-black !border-b !border-gray-700">
                {{ $t('chooseClassModal.cost') }}
              </th>
              <th class="!font-bold text-center text-black !border-b !border-gray-700">
                {{ $t('chooseClassModal.chooseClass') }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(cls, index) in classes"
              :key="cls.key"
              :class="cls.key === currentClass.toLowerCase() ? 'bg-green-100' : 'bg-sand-replace'"
            >
              <td
                class="text-center py-1 !px-1"
                :class="index !== classes.length - 1 ? '!border-b !border-gray-700' : ''"
              >
                <img :src="cls.img" class="h-8 w-8 mx-auto" />
                <div class="text-sm font-medium mt-1 text-black">
                  {{ $t(`chooseClassModal.${cls.key}`) }}
                </div>
              </td>
              <td
                class="text-center text-xs py-1 !px-1 text-black"
                :class="index !== classes.length - 1 ? '!border-b !border-gray-700' : ''"
              >
                <div
                  v-for="(line, i) in $t(`chooseClassModal.bonus${capitalize(cls.key)}`).split(
                    '\n',
                  )"
                  :key="i"
                  class="py-0.5"
                >
                  {{ line }}
                </div>
              </td>
              <td
                class="text-center text-sm !px-1 text-black"
                :class="index !== classes.length - 1 ? '!border-b !border-gray-700' : ''"
              >
                <span v-if="cls.owned" class="text-green-700 font-medium">{{
                  $t('chooseClassModal.alreadyPurchased')
                }}</span>
                <span v-else-if="cls.cost === 0" class="text-green-700 font-medium">{{
                  $t('chooseClassModal.free')
                }}</span>
                <span v-else>{{ cls.cost }} {{ $t('myCharacter.satoshi') }}</span>
              </td>
              <td
                class="text-center !px-1"
                :class="index !== classes.length - 1 ? '!border-b !border-gray-700' : ''"
              >
                <span v-if="cls.key === currentClass.toLowerCase()" class="text-green-700 text-lg"
                  >✓</span
                >
                <span v-else-if="playerSatoshi < cls.cost" class="text-red-600 text-xs">
                  {{ $t('chooseClassModal.notEnoughSatoshi') }}
                </span>
                <v-btn
                  v-else
                  :height="32"
                  class="!text-xs !px-2 !py-1 bg-green-button !font-bold !rounded-md"
                  @click="$emit('chooseClass', cls.key)"
                >
                  <span class="text-white capitalize">{{
                    cls.owned ? $t('chooseClassModal.switch') : $t('chooseClassModal.chooseClass')
                  }}</span>
                </v-btn>
              </td>
            </tr>
          </tbody>
        </v-table>
      </v-card-text>

      <v-card-actions v-if="!isFirstSelection" class="justify-end py-2 px-4 pb-4">
        <v-btn class=" outline outline-black rounded-md text-black" @click="$emit('update:modelValue', false)">
          {{ $t('chooseClassModal.close') }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue'
import type { PropType } from 'vue'
import type { CharacterClass } from '@/stores/character'
import warriorSvg from '../assets/svg/warrior.svg'
import paladinSvg from '../assets/svg/paladin.svg'
import merchantSvg from '../assets/svg/merchand.svg'
import guardianSvg from '../assets/svg/guardian.svg'
import berserkerSvg from '../assets/svg/berserker.svg'
import thiefSvg from '../assets/svg/thief.svg'

const IMAGE_MAP: Record<string, string> = {
  warrior: warriorSvg,
  paladin: paladinSvg,
  merchant: merchantSvg,
  guardian: guardianSvg,
  berserker: berserkerSvg,
  thief: thiefSvg,
}

export default defineComponent({
  name: 'ChooseClassModal',
  props: {
    modelValue: {
      type: Boolean,
      required: true,
    },
    currentClass: {
      type: String,
      default: '',
    },
    playerSatoshi: {
      type: Number,
      default: 0,
    },
    isFirstSelection: {
      type: Boolean,
      default: false,
    },
    availableClasses: {
      type: Array as PropType<CharacterClass[]>,
      default: () => [],
    },
    unlockedClasses: {
      type: Array as PropType<string[]>,
      default: () => [],
    },
  },
  emits: ['update:modelValue', 'chooseClass'],
  setup(props) {
    const classes = computed(() => {
      const ownedSet = new Set(props.unlockedClasses)
      return props.availableClasses.map((cls) => {
        const owned = ownedSet.has(cls.key)
        const cost = props.isFirstSelection ? cls.first_cost : owned ? 0 : cls.cost
        return { key: cls.key, img: IMAGE_MAP[cls.key] ?? '', cost, owned }
      })
    })

    function capitalize(str: string): string {
      return str.charAt(0).toUpperCase() + str.slice(1)
    }

    return { classes, capitalize }
  },
})
</script>

<style scoped>
tbody tr:last-child td {
  border-bottom: none !important;
}
</style>
