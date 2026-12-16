<script setup>
import { whatsapp3d } from '../data/contato'
import { marca3d } from '../data/impressao3d'
import QrFalso from './QrFalso.vue'

// Topo de /impressao-3d. À direita, uma impressora desenhada em CSS imprime,
// camada por camada, duas peças que se revezam: o símbolo da AE (os mesmos
// polígonos do favicon.svg) e uma placa de QR Code. Com movimento reduzido
// só o símbolo aparece, já pronto.
</script>

<template>
  <section id="impressao-3d" class="p3h">
    <div class="glow" aria-hidden="true" style="position: absolute; right: -200px; top: -240px; width: 760px; height: 760px; border-radius: 50%; background: radial-gradient(circle, rgba(140,40,240,0.45) 0%, rgba(13,11,18,0) 65%); pointer-events: none"></div>

    <div class="p3h-grade">
      <div class="p3h-texto">
        <p class="m in t1" style="margin: 0 0 28px; font-size: 13px; color: #C9A4FF; display: flex; align-items: center; gap: 12px">
          <span aria-hidden="true" style="width: 32px; height: 2px; background: #9B3BFF; display: inline-block"></span>{{ marca3d.nome }} · Impressão 3D
        </p>
        <h1 class="in t2" style="margin: 0; font-size: clamp(42px, 6vw, 80px); line-height: 1.02; font-weight: 300; letter-spacing: -0.035em; color: #FFFFFF">
          Sua marca<br />
          <span style="font-weight: 800">sai da</span> <span class="grad" style="font-weight: 800">tela.</span>
        </h1>
        <p class="in t3" style="margin: 28px 0 0; max-width: 540px; font-size: 19px; line-height: 1.6; color: #B9B2C7">
          A {{ marca3d.nome }} é a impressão 3D da AE: chaveiros, placas, decoração e brindes construídos camada por
          camada, sob medida para a sua empresa ou o seu evento.
        </p>
        <div class="in t4" style="margin-top: 40px; display: flex; flex-wrap: wrap; gap: 14px">
          <a class="btn btn-p" :href="whatsapp3d" style="display: inline-flex; align-items: center; gap: 10px; min-height: 56px; padding: 0 28px; border-radius: 999px; background: linear-gradient(100deg,#6A0DC9,#9B3BFF); color: #FFFFFF; text-decoration: none; font-weight: 600; font-size: 16px">
            Pedir orçamento
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>
          </a>
          <RouterLink class="btn btn-g" to="/impressao-3d#monte-3d" style="display: inline-flex; align-items: center; min-height: 56px; padding: 0 28px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.22); color: #F4F1FA; text-decoration: none; font-weight: 500; font-size: 16px">
            Testar minha marca
          </RouterLink>
          <a class="btn btn-g" :href="marca3d.instagram" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 10px; min-height: 56px; padding: 0 24px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.22); color: #F4F1FA; text-decoration: none; font-weight: 500; font-size: 16px">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></svg>
            {{ marca3d.instagramLabel }}
          </a>
        </div>
        <ul class="in t5 vh-tags">
          <li>Chaveiros</li>
          <li>Placas</li>
          <li>Decoração</li>
          <li>Brindes</li>
        </ul>
      </div>

      <div class="p3h-cena in t3" role="img" aria-label="Ilustração de uma impressora 3D imprimindo, camada por camada, o símbolo da AE e uma placa de QR Code">
        <div class="p3h-barras" aria-hidden="true">
          <div class="bar" style="width: 200px; height: 26px; border-radius: 6px; transform: skewX(-28deg); background: linear-gradient(90deg,#6A0DC9,#A63BFF); animation-delay: .3s"></div>
          <div class="bar" style="width: 130px; height: 26px; border-radius: 6px; transform: skewX(-28deg); background: linear-gradient(90deg,#6A0DC9,#A63BFF); animation-delay: .45s"></div>
          <div class="bar" style="width: 200px; height: 26px; border-radius: 6px; transform: skewX(-28deg); background: linear-gradient(90deg,#6A0DC9,#A63BFF); animation-delay: .6s"></div>
        </div>

        <div class="p3-maq" aria-hidden="true">
          <div class="p3-maq-topo">
            <span class="m">sua-marca.stl</span>
            <span class="m p3-status"><i class="live"></i>Imprimindo</span>
          </div>

          <div class="p3-camara">
            <div class="p3-obra">
              <svg class="p3-peca" viewBox="215 218 825 608">
                <defs>
                  <linearGradient id="p3-roxo" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stop-color="#7A12E0" />
                    <stop offset="1" stop-color="#B57BFF" />
                  </linearGradient>
                  <pattern id="p3-camadas" patternUnits="userSpaceOnUse" width="40" height="22">
                    <rect y="17" width="40" height="5" fill="#0D0B12" opacity=".2" />
                  </pattern>
                  <clipPath id="p3-recorte">
                    <polygon points="533,218 705,525 908,525 848,643 625,643 533,472 345,825 215,825" />
                    <polygon points="608,240 1040,240 1040,353 664,353" />
                    <polygon points="637,707 1040,707 1040,826 695,826" />
                  </clipPath>
                </defs>
                <polygon points="533,218 705,525 908,525 848,643 625,643 533,472 345,825 215,825" fill="#F0E6FF" />
                <polygon points="608,240 1040,240 1040,353 664,353" fill="url(#p3-roxo)" />
                <polygon points="637,707 1040,707 1040,826 695,826" fill="url(#p3-roxo)" />
                <rect x="215" y="218" width="825" height="608" fill="url(#p3-camadas)" clip-path="url(#p3-recorte)" />
              </svg>
              <!-- Placa de QR Code vista de frente: a placa branca encaixada na base roxa. -->
              <svg class="p3-peca is-placa" viewBox="0 0 200 300">
                <defs>
                  <pattern id="p3-camadas-placa" patternUnits="userSpaceOnUse" width="40" height="11">
                    <rect y="8.5" width="40" height="2.5" fill="#0D0B12" opacity=".13" />
                  </pattern>
                  <clipPath id="p3-recorte-placa">
                    <rect x="30" width="140" height="290" rx="14" />
                    <rect x="14" y="268" width="172" height="32" rx="8" />
                  </clipPath>
                </defs>
                <rect x="30" width="140" height="290" rx="14" fill="#FFFFFF" />
                <rect x="38" y="8" width="124" height="250" rx="9" fill="none" stroke="#16131D" stroke-width="4" />
                <rect x="83" y="24" width="34" height="34" rx="9" fill="url(#p3-roxo)" />
                <text class="d" x="100" y="48" text-anchor="middle" font-size="20" font-weight="800" fill="#FFFFFF">S</text>
                <text class="d" x="100" y="84" text-anchor="middle" font-size="17" font-weight="800" fill="#16131D">Sua marca</text>
                <text class="d" x="100" y="104" text-anchor="middle" font-size="13" font-weight="700" fill="#7A12E0">Instagram</text>
                <QrFalso x="54" y="116" width="92" height="92" style="color: #16131D" />
                <text x="100" y="230" text-anchor="middle" font-size="10" font-weight="700" fill="#16131D">@suamarca</text>
                <rect x="14" y="268" width="172" height="32" rx="8" fill="url(#p3-roxo)" />
                <rect width="200" height="300" fill="url(#p3-camadas-placa)" clip-path="url(#p3-recorte-placa)" />
              </svg>
              <div class="p3-trilho">
                <div class="p3-eixo"><div class="p3-carro"><span class="p3-bico"></span></div></div>
              </div>
            </div>
            <div class="p3-mesa"></div>
          </div>

          <div class="p3-maq-pe">
            <span class="m">Camada por camada</span>
            <div class="p3-prog"><i></i></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
