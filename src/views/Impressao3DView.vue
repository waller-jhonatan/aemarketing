<script setup>
import Hero3D from '../components/Hero3D.vue'
import MarqueeStrip from '../components/MarqueeStrip.vue'
import Catalogo3D from '../components/Catalogo3D.vue'
import Monte3D from '../components/Monte3D.vue'
import Etapas3D from '../components/Etapas3D.vue'
import ContatoSection from '../components/ContatoSection.vue'
import { whatsapp3d } from '../data/contato'
import { faixa3d, marca3d } from '../data/impressao3d'
</script>

<template>
  <Hero3D />
  <MarqueeStrip :itens="faixa3d" />
  <Catalogo3D />
  <Monte3D />
  <Etapas3D />
  <ContatoSection
    :whatsapp="whatsapp3d"
    :instagram="marca3d.instagram"
    :instagram-label="marca3d.instagramLabel"
    texto="Conte pra gente o que você quer imprimir. A conversa é rápida e sem compromisso."
  >
    Se dá para imaginar, <span class="grad" style="font-weight: 800">dá para imprimir.</span>
  </ContatoSection>
</template>
