<template>
  <!-- Solo se renderiza cuando hay un data-ad-slot configurado -->
  <div v-if="isConfigured" class="my-6 text-center" aria-label="Publicidad">
    <ins
      class="adsbygoogle"
      style="display: block"
      data-ad-client="ca-pub-4031505938944487"
      :data-ad-slot="adSlot"
      data-ad-format="auto"
      data-full-width-responsive="true"
    ></ins>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted } from 'vue'

/**
 * Unidad de anuncio de Google AdSense (banner adaptativo).
 *
 * ⚠️ IMPORTANTE para que el anuncio se renderice:
 *   1. En tu cuenta de AdSense crea una unidad de anuncio (Display / adaptativo).
 *   2. Copia el "data-ad-slot" (p. ej. 1234567890) y pégalo en AD_SLOT_ID.
 *   3. Despliega y Google podrá reconocer el código y mostrar anuncios tras la aprobación.
 *
 * El script cargador (adsbygoogle.js) ya está en el <head> de index.html.
 */
const AD_SLOT_ID = '0000000000' // TODO: reemplaza por tu data-ad-slot real

export default defineComponent({
  name: 'AdSenseBanner',
  setup() {
    const isConfigured = AD_SLOT_ID !== '0000000000'

    onMounted(() => {
      if (!isConfigured) return
      try {
        ;(window.adsbygoogle = window.adsbygoogle || []).push({})
      } catch {
        /* silencioso: no romper la página si AdSense falla */
      }
    })

    return { adSlot: AD_SLOT_ID, isConfigured }
  },
})
</script>
