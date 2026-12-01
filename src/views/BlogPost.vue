<template>
  <div class="bg-[#0a0500] text-[#f5e6c8] min-h-screen">
    <PublicNav />
    <div class="max-w-[800px] mx-auto py-10 px-6">
      <!-- 404 fallback -->
      <div v-if="!postKey" class="text-center py-24">
        <p class="text-amber-300 text-lg">Article not found.</p>
        <router-link :to="{ name: 'Blog' }" class="text-amber-500 mt-4 inline-block">
          {{ $t('blog.backToBlog') }}
        </router-link>
      </div>

      <!-- Article -->
      <article v-else>
        <!-- Header -->
        <div class="flex items-center gap-3 mb-4">
          <span
            class="bg-[#f59e0b22] text-amber-500 border border-[#f59e0b44] text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider"
          >
            {{ $t(`blog.${postKey}.tag`) }}
          </span>
          <span class="text-[#a8895a] text-xs">{{ $t(`blog.${postKey}.date`) }}</span>
        </div>
        <h1
          class="text-[clamp(1.5rem,3.5vw,2.4rem)] font-extrabold text-amber-300 mb-6 leading-snug"
        >
          {{ $t(`blog.${postKey}.title`) }}
        </h1>
        <hr class="border-[#3d2600] mb-8" />

        <!-- ── Post 1: Welcome ── -->
        <template v-if="postKey === 'post1'">
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post1.p1') }}</p>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post1.p2') }}</p>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post1.p3') }}</p>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post1.p4') }}</p>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">
            {{ $t('blog.post1.p5a') }}
            <router-link :to="{ name: 'Signup' }" class="text-amber-500 no-underline">{{
              $t('blog.post1.p5link')
            }}</router-link>
            {{ $t('blog.post1.p5b') }}
          </p>
        </template>

        <!-- ── Post 2: Class Guide ── -->
        <template v-else-if="postKey === 'post2'">
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post2.intro') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post2.h3_1') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post2.p1') }}</p>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post2.p2') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post2.h3_2') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post2.p3') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post2.h3_3') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post2.p4') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post2.h3_4') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post2.p5') }}</p>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">
            {{ $t('blog.post2.p6a') }}
            <router-link :to="{ name: 'Guide' }" class="text-amber-500 no-underline">{{
              $t('blog.post2.p6link')
            }}</router-link
            >.
          </p>
        </template>

        <!-- ── Post 3: Beginner Mistakes ── -->
        <template v-else-if="postKey === 'post3'">
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post3.intro') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post3.h3_1') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post3.p1') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post3.h3_2') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post3.p2') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post3.h3_3') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post3.p3') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post3.h3_4') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post3.p4') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post3.h3_5') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post3.p5') }}</p>
        </template>

        <!-- ── Post 4: Lightning Network ── -->
        <template v-else-if="postKey === 'post4'">
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post4.intro') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post4.h3_1') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post4.p1') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post4.h3_2') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post4.p2') }}</p>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post4.p3') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post4.h3_3') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post4.p4') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post4.h3_4') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post4.p5') }}</p>
          <ul class="flex flex-col gap-2 list-none p-0 my-2.5 mb-6">
            <li
              v-for="(w, i) in $tm('blog.post4.wallets')"
              :key="i"
              class="text-[#d6b87a] text-sm leading-relaxed pl-3.5 border-l-2 border-[#f59e0b44]"
            >
              {{ w }}
            </li>
          </ul>
        </template>

        <!-- ── Post 5: Banking Strategy ── -->
        <template v-else-if="postKey === 'post5'">
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post5.intro') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post5.h3_1') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post5.p1') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post5.h3_2') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post5.p2') }}</p>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post5.p3') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post5.h3_3') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post5.p4') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post5.h3_4') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">
            {{ $t('blog.post5.p5a') }}
            <router-link :to="{ name: 'Guide' }" class="text-amber-500 no-underline">{{
              $t('blog.post5.p5link')
            }}</router-link>
            {{ $t('blog.post5.p5b') }}
            <a href="mailto:contact@satoshi-fighters.com" class="text-amber-500 no-underline"
              >contact@satoshi-fighters.com</a
            >.
          </p>
        </template>

        <!-- ── Post 6: What Is a Satoshi ── -->
        <template v-else-if="postKey === 'post6'">
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post6.intro') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post6.h3_1') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post6.p1') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post6.h3_2') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post6.p2') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post6.h3_3') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post6.p3') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post6.h3_4') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post6.p4') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post6.h3_5') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post6.p5') }}</p>
        </template>

        <!-- ── Post 7: PvP Combat Explained ── -->
        <template v-else-if="postKey === 'post7'">
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post7.intro') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post7.h3_1') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post7.p1') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post7.h3_2') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post7.p2') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post7.h3_3') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post7.p3') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post7.h3_4') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post7.p4') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post7.h3_5') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post7.p5') }}</p>
        </template>

        <!-- ── Post 8: Bitcoin vs Traditional Currencies ── -->
        <template v-else-if="postKey === 'post8'">
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post8.intro') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post8.h3_1') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post8.p1') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post8.h3_2') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post8.p2') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post8.h3_3') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post8.p3') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post8.h3_4') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post8.p4') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post8.h3_5') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post8.p5') }}</p>
        </template>

        <!-- ── Post 9: Stamina & Tokens ── -->
        <template v-else-if="postKey === 'post9'">
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post9.intro') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post9.h3_1') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post9.p1') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post9.h3_2') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post9.p2') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post9.h3_3') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post9.p3') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post9.h3_4') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post9.p4') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post9.h3_5') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post9.p5') }}</p>
        </template>

        <!-- ── Post 10: Future of Bitcoin Gaming ── -->
        <template v-else-if="postKey === 'post10'">
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post10.intro') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post10.h3_1') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post10.p1') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post10.h3_2') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post10.p2') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post10.h3_3') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post10.p3') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post10.h3_4') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post10.p4') }}</p>
          <h2 class="text-base font-bold text-[#f5e6c8] mt-7 mb-2">{{ $t('blog.post10.h3_5') }}</h2>
          <p class="text-[#d6b87a] leading-relaxed text-sm mb-4">{{ $t('blog.post10.p5') }}</p>
        </template>

        <!-- Footer nav -->
        <div class="mt-12 pt-8 border-t border-[#3d2600]">
          <router-link :to="{ name: 'Blog' }" class="text-amber-500 no-underline text-sm">
            {{ $t('blog.backToBlog') }}
          </router-link>
        </div>
      </article>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue'
import { useRoute } from 'vue-router'
import PublicNav from '@/components/PublicNav.vue'

const SLUG_TO_POST: Record<string, string> = {
  'welcome-to-the-arena': 'post1',
  'class-guide': 'post2',
  'beginner-mistakes': 'post3',
  'lightning-network-explained': 'post4',
  'banking-strategy': 'post5',
  'what-is-a-satoshi': 'post6',
  'pvp-combat-explained': 'post7',
  'bitcoin-vs-game-currencies': 'post8',
  'stamina-tokens-guide': 'post9',
  'future-of-bitcoin-gaming': 'post10',
}

export default defineComponent({
  name: 'BlogPost',
  components: { PublicNav },
  props: {
    slug: {
      type: String,
      required: true,
    },
  },
  setup(props) {
    const route = useRoute()
    const postKey = computed(
      () => SLUG_TO_POST[props.slug] ?? SLUG_TO_POST[route.params.slug as string] ?? null,
    )
    return { postKey }
  },
})
</script>
