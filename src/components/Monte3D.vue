<script setup>
import { computed, ref } from 'vue'
import { whatsappCom } from '../data/contato'
import { filamentos3d, formas3d } from '../data/impressao3d'
import QrFalso from './QrFalso.vue'

// "Veja a sua marca virar peça": o visitante digita um nome, escolhe o formato
// e a cor, e a peça aparece em 3D na mesa de impressão. Tudo em CSS: a
// espessura é uma pilha de camadas (translateZ), como numa impressão de verdade.
const CAMADAS = 12
const RELEVO = 5
// Espessura da placa em pé do formato QR Code.
const CAMADAS_PLACA = 4
const PADRAO = 'Sua marca'

const texto = ref('')
const forma = ref(formas3d[0])
const cor = ref(filamentos3d[0])
const giro = ref({ x: 0, z: 0 })

const mostrado = computed(() => texto.value.trim() || PADRAO)
// Nomes longos diminuem a letra para a peça continuar cabendo na mesa.
const tamanho = computed(() => `${Math.round(Math.max(24, Math.min(60, 380 / mostrado.value.length)))}px`)

// Placa QR Code: o nome vai no topo da placa, a inicial vira o "logo" e o @
// sai do próprio nome, sem acentos nem espaços.
const tamanhoPlaca = computed(() => `${Math.round(Math.max(9, Math.min(17, 200 / mostrado.value.length)))}px`)
const inicial = computed(() => mostrado.value.replace(/[^\p{L}\p{N}]/gu, '').charAt(0).toUpperCase() || 'A')
const arroba = computed(() => {
  const limpo = mostrado.value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9._]/g, '')
  return `@${limpo || 'suamarca'}`
})

const pedido = computed(() => {
  const nome = texto.value.trim()
  const peca = forma.value.pedido
  const comTexto = nome ? ` com o texto "${nome}"` : ''
  return whatsappCom(`Olá! Quero um orçamento de impressão 3D: ${peca}${comTexto} na cor ${cor.value.nome.toLowerCase()}.`)
})

// A mesa acompanha o mouse; no toque fica só no balanço automático.
function girar(e) {
  if (e.pointerType !== 'mouse') return
  const r = e.currentTarget.getBoundingClientRect()
  giro.value = {
    x: ((e.clientY - r.top) / r.height - 0.5) * -16,
    z: ((e.clientX - r.left) / r.width - 0.5) * 28,
  }
}
</script>

<template>
  <section id="monte-3d" class="p3m">
    <div class="glow" aria-hidden="true" style="position: absolute; left: -260px; bottom: -300px; width: 760px; height: 760px; border-radius: 50%; background: radial-gradient(circle, rgba(140,40,240,0.35) 0%, rgba(13,11,18,0) 65%); pointer-events: none"></div>

    <div class="p3m-grade">
      <div class="p3m-intro">
        <p class="m rv" style="margin: 0 0 24px; font-size: 13px; color: #C9A4FF; display: flex; align-items: center; gap: 12px">
          <span aria-hidden="true" style="width: 32px; height: 2px; background: #9B3BFF; display: inline-block"></span>Teste agora
        </p>
        <h2 class="rv" style="margin: 0; font-size: clamp(36px, 4.8vw, 64px); line-height: 1.05; font-weight: 300; letter-spacing: -0.035em; color: #FFFFFF">
          Veja a sua marca <span class="grad" style="font-weight: 800">virar peça.</span>
        </h2>
        <p class="rv" style="margin: 24px 0 0; max-width: 500px; font-size: 18px; line-height: 1.6; color: #B9B2C7">
          Digite o nome da sua empresa ou do seu evento, escolha o formato e a cor. Gostou? A gente transforma em peça
          de verdade.
        </p>
      </div>

      <!-- No celular os controles ficam abaixo da prévia, para dar para ver a peça mudando. -->
      <div class="p3m-controles">
        <div class="rv p3m-campos">
          <label class="p3m-campo">
            <span class="m">Nome ou frase</span>
            <input v-model="texto" type="text" maxlength="18" :placeholder="PADRAO" autocomplete="off" spellcheck="false" />
          </label>

          <div class="p3m-campo">
            <span class="m" id="p3m-forma">Formato</span>
            <div class="p3m-formas" role="group" aria-labelledby="p3m-forma">
              <button
                v-for="f in formas3d"
                :key="f.id"
                type="button"
                :class="{ 'is-ativo': forma.id === f.id }"
                :aria-pressed="forma.id === f.id"
                @click="forma = f"
              >
                {{ f.nome }}
              </button>
            </div>
          </div>

          <div class="p3m-campo">
            <span class="m" id="p3m-cor">Cor · {{ cor.nome }}</span>
            <div class="p3m-cores" role="group" aria-labelledby="p3m-cor">
              <button
                v-for="c in filamentos3d"
                :key="c.id"
                type="button"
                :class="{ 'is-ativo': cor.id === c.id }"
                :style="{ '--c': c.topo }"
                :aria-label="c.nome"
                :aria-pressed="cor.id === c.id"
                @click="cor = c"
              ></button>
            </div>
          </div>
        </div>

        <div class="rv" style="margin-top: 32px; display: flex; flex-wrap: wrap; align-items: center; gap: 14px 20px">
          <a class="btn btn-p" :href="pedido" style="display: inline-flex; align-items: center; gap: 10px; min-height: 56px; padding: 0 28px; border-radius: 999px; background: linear-gradient(100deg,#6A0DC9,#9B3BFF); color: #FFFFFF; text-decoration: none; font-weight: 600; font-size: 16px">
            Pedir esta peça no WhatsApp
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>
          </a>
        </div>
        <p class="rv p3m-nota">
          Prévia ilustrativa. Formato, tamanho e cor finais são combinados no pedido.
          <template v-if="forma.id === 'qrcode'">O QR Code de verdade é gerado com o seu link.</template>
        </p>
      </div>

      <div
        class="rv p3-palco"
        role="img"
        :aria-label="`Prévia em 3D: ${forma.pedido} na cor ${cor.nome.toLowerCase()} com o texto ${mostrado}`"
        @pointermove="girar"
        @pointerleave="giro = { x: 0, z: 0 }"
      >
        <span class="m p3-palco-chip"><i class="live" aria-hidden="true"></i>Prévia</span>
        <span class="m p3-palco-dica" aria-hidden="true">Passe o mouse para girar</span>

        <div class="p3-cama" aria-hidden="true" :style="{ '--gx': `${giro.x}deg`, '--gz': `${giro.z}deg` }">
          <div class="p3-balanco">
            <div class="p3-cama-grade"></div>
            <div
              class="p3-obj"
              :class="`is-${forma.id}`"
              :style="{ '--topo': cor.topo, '--lado': cor.lado, '--txt': cor.texto, '--txt-lado': cor.textoLado, '--acento': cor.acento, '--camadas': CAMADAS }"
            >
              <i v-for="n in CAMADAS" :key="n" class="p3-cam" :style="{ '--i': n - 1 }"></i>
              <div class="p3-face">
                <span v-if="forma.id === 'chaveiro'" class="p3-furo"></span>
                <span v-if="forma.id !== 'qrcode'" class="p3-txt" :style="{ fontSize: tamanho }">
                  <b v-for="k in RELEVO" :key="k" :style="{ '--k': k - 1 }">{{ mostrado }}</b>
                </span>
              </div>
              <!-- Placa QR Code: a peça de cima vira a base, e a placa fica em pé encaixada nela. -->
              <div v-if="forma.id === 'qrcode'" class="p3-totem" :style="{ '--camadas': CAMADAS_PLACA }">
                <i v-for="n in CAMADAS_PLACA" :key="n" class="p3-cam" :style="{ '--i': n - 1 }"></i>
                <div class="p3-totem-face">
                  <span class="p3-totem-logo d">{{ inicial }}</span>
                  <strong class="d" :style="{ fontSize: tamanhoPlaca }">{{ mostrado }}</strong>
                  <em class="d">Instagram</em>
                  <QrFalso />
                  <span class="p3-totem-arroba">{{ arroba }}</span>
                </div>
              </div>
              <span v-if="forma.id === 'chaveiro'" class="p3-argola"></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
