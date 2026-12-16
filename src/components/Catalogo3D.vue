<script setup>
import { ref } from 'vue'
import { whatsapp3d } from '../data/contato'
import { filtros3d, itens3d } from '../data/impressao3d'
import QrFalso from './QrFalso.vue'

// "O que a gente imprime": os itens ficam sempre na grade; o filtro só apaga
// os que não são do público escolhido, para nada pular de lugar.
const filtro = ref('todos')
const fora = (item) => filtro.value !== 'todos' && !item.para.includes(filtro.value)
const rotulo = { empresas: 'Empresas', eventos: 'Eventos' }
</script>

<template>
  <section id="catalogo-3d" class="p3c">
    <div class="glow" aria-hidden="true" style="position: absolute; right: -240px; top: -220px; width: 720px; height: 720px; border-radius: 50%; background: radial-gradient(circle, rgba(140,40,240,0.16) 0%, rgba(246,244,249,0) 65%); pointer-events: none"></div>
    <div style="position: relative; max-width: 1240px; margin: 0 auto">
      <div class="p3c-cab">
        <div class="rv" style="flex: 1 1 560px; min-width: 0">
          <p class="m" style="margin: 0 0 20px; font-size: 13px; color: #6B12C9; display: flex; align-items: center; gap: 12px">
            <span aria-hidden="true" style="width: 32px; height: 2px; background: #6B12C9; display: inline-block"></span>O que a gente imprime
          </p>
          <h2 style="margin: 0; font-size: clamp(36px, 4.6vw, 60px); line-height: 1.05; font-weight: 800; letter-spacing: -0.03em">
            Do chaveiro ao letreiro, <span class="grad">tudo com a sua cara.</span>
          </h2>
          <p class="p3c-sub">
            Acessórios de todo tipo, pensados para quem tem uma marca para mostrar ou um dia para comemorar.
          </p>
        </div>
        <div class="rv p3-filtro" role="group" aria-label="Mostrar itens para">
          <button
            v-for="f in filtros3d"
            :key="f.id"
            type="button"
            :class="{ 'is-ativo': filtro === f.id }"
            :aria-pressed="filtro === f.id"
            @click="filtro = f.id"
          >
            {{ f.nome }}
          </button>
        </div>
      </div>

      <ul class="p3-itens">
        <li
          v-for="item in itens3d"
          :key="item.titulo"
          class="rv card p3-item"
          :class="{ 'is-fora': fora(item), 'is-destaque': item.destaque }"
          :aria-hidden="fora(item) || undefined"
        >
          <template v-if="item.destaque">
            <div class="p3-dq-texto">
              <span class="m p3-dq-chip">{{ item.chip }}</span>
              <h3 class="d">{{ item.titulo }}</h3>
              <p>{{ item.texto }}</p>
            </div>
            <!-- Miniatura da peça: o display de balcão com QR Code ou a plaquinha de foto. -->
            <div v-if="item.destaque === 'display'" class="p3-mock is-display" aria-hidden="true">
              <span class="m">Siga e avalie</span>
              <QrFalso />
              <b>@suamarca</b>
            </div>
            <div v-else class="p3-mock is-plaquinha" aria-hidden="true">
              <i></i>
              <b>#seuevento</b>
            </div>
          </template>
          <template v-else>
          <span class="p3-icone" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <template v-if="item.icone === 'chaveiro'">
                <circle cx="12" cy="5.5" r="3.5" /><path d="M12 9v2.5" /><rect x="6" y="11.5" width="12" height="10.5" rx="3" /><path d="M9.5 17h5" />
              </template>
              <template v-else-if="item.icone === 'placa'">
                <rect x="3" y="4" width="18" height="12" rx="2" /><path d="M7 8.5h10M7 11.5h6M12 16v4M8.5 20h7" />
              </template>
              <template v-else-if="item.icone === 'decoracao'">
                <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" /><path d="M20 3v4M22 5h-4" />
              </template>
              <template v-else-if="item.icone === 'brinde'">
                <rect x="3" y="8" width="18" height="4" rx="1" /><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" /><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
              </template>
              <template v-else-if="item.icone === 'display'">
                <rect x="5" y="3" width="14" height="14" rx="2" /><path d="M9 7h2v2H9zM13 11h2v2h-2zM14 7h1M9 12v1M12 17v4M8.5 21h7" />
              </template>
              <template v-else-if="item.icone === 'trofeu'">
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16" /><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" /><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
              </template>
              <template v-else-if="item.icone === 'lembranca'">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </template>
              <template v-else-if="item.icone === 'luz'">
                <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /><path d="M9 18h6M10 22h4" />
              </template>
              <template v-else-if="item.icone === 'mascote'">
                <path d="M9 10h.01M15 10h.01" /><path d="M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z" />
              </template>
              <template v-else-if="item.icone === 'cracha'">
                <rect x="4" y="6" width="16" height="15" rx="2" /><path d="M10 6V3h4v3" /><circle cx="12" cy="12" r="2.2" /><path d="M8.5 17.5h7" />
              </template>
              <template v-else-if="item.icone === 'mesa'">
                <rect x="6" y="3" width="12" height="13" rx="2" /><path d="M10.8 8l1.7-1.2v5.7M12 16v4M8.5 20h7" />
              </template>
              <template v-else-if="item.icone === 'alianca'">
                <circle cx="12" cy="15" r="6" /><path d="M9.5 3.5h5L16 6l-4 3-4-3z" />
              </template>
              <template v-else>
                <circle cx="12" cy="4.5" r="2" /><path d="M12 6.5V12M5 21v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7M3.5 21h17" /><path d="M5 16.5c1.2 0 1.2 1 2.3 1s1.2-1 2.4-1 1.2 1 2.3 1 1.2-1 2.3-1 1.2 1 2.4 1 1.1-1 2.3-1" />
              </template>
            </svg>
          </span>
          <h3 class="d">{{ item.titulo }}</h3>
          <p>{{ item.texto }}</p>
          </template>
          <div class="p3-para">
            <span v-for="p in item.para" :key="p" class="m">{{ rotulo[p] }}</span>
          </div>
        </li>

        <li class="rv p3-item is-chamada">
          <div>
            <h3 class="d">Não achou o que procurava?</h3>
            <p>Se dá para imaginar, dá para imprimir. Conte a sua ideia e a gente diz como fica.</p>
          </div>
          <a class="btn" :href="whatsapp3d">
            Contar minha ideia
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>
