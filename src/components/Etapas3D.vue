<script setup>
import { etapas3d } from '../data/impressao3d'

// "Como funciona": quatro etapas, e a pilha ao lado do número ganha uma
// camada a cada etapa, como a peça na impressora.
</script>

<template>
  <section id="como-imprimimos" class="p3e">
    <div style="max-width: 1240px; margin: 0 auto">
      <div class="rv" style="max-width: 760px; margin-bottom: 56px">
        <p class="m" style="margin: 0 0 20px; font-size: 13px; color: #6B12C9; display: flex; align-items: center; gap: 12px">
          <span aria-hidden="true" style="width: 32px; height: 2px; background: #6B12C9; display: inline-block"></span>Como funciona
        </p>
        <h2 style="margin: 0; font-size: clamp(36px, 4.6vw, 60px); line-height: 1.05; font-weight: 800; letter-spacing: -0.03em">
          Da ideia à peça, <span class="grad">em quatro camadas.</span>
        </h2>
      </div>

      <ol class="p3e-lista">
        <li v-for="(e, i) in etapas3d" :key="e.n" class="rv p3e-etapa">
          <div class="p3e-topo">
            <span class="d grad">{{ e.n }}</span>
            <span class="p3e-pilha" aria-hidden="true">
              <i v-for="c in etapas3d.length" :key="c" :class="{ 'is-cheia': c <= i + 1 }" :style="{ '--c': c - 1 }"></i>
            </span>
          </div>
          <h3 class="d">{{ e.titulo }}</h3>
          <p>{{ e.texto }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
