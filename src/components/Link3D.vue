<script setup>
import { marca3d } from '../data/impressao3d'

// Chamada da home para a página de impressão 3D, com o camaleão da AE Criativa 3D.
</script>

<template>
  <section id="para-3d" class="p3l">
    <div style="max-width: 1240px; margin: 0 auto">
      <RouterLink class="rv evlink p3l-cartao" to="/impressao-3d">
        <img class="p3l-mascote" src="/img/criativa3d-mascote.webp" alt="" width="411" height="277" loading="lazy" />
        <span class="p3l-texto">
          <span class="m p3l-chip">Novo · {{ marca3d.nome }}</span>
          <strong class="d">A sua marca também em 3D.</strong>
          <span>Chaveiros, placas, decoração e brindes impressos sob medida para empresas e eventos.</span>
        </span>
        <span class="p3l-ir">
          Conhecer a impressão 3D
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>
        </span>
      </RouterLink>
    </div>
  </section>
</template>
