const WHATSAPP = 'https://wa.me/5531971967165'

export const contato = {
  whatsapp: WHATSAPP,
  whatsappLabel: '(31) 97196-7165',
  instagram: 'https://www.instagram.com/aemarketiing/',
  instagramLabel: '@aemarketiing',
}

export const whatsappEmpresa = `${WHATSAPP}?text=${encodeURIComponent('Olá! Quero uma proposta de gestão de redes para a minha empresa.')}`
export const whatsappEvento = `${WHATSAPP}?text=${encodeURIComponent('Olá! Quero um orçamento de videomaker para o meu evento.')}`

// WhatsApp com uma mensagem qualquer já escrita (usado na prévia da impressão 3D).
export const whatsappCom = (texto) => `${WHATSAPP}?text=${encodeURIComponent(texto)}`
export const whatsapp3d = whatsappCom('Olá! Quero um orçamento de impressão 3D.')

// Reel usado na página /video-maker.
export const reelVideomaker = 'https://www.instagram.com/aemarketiing/reel/DaREm6tuPxR/'
