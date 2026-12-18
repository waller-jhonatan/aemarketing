// Conteúdo da página /impressao-3d (AE Criativa 3D, o segmento de impressão 3D da AE).

export const marca3d = {
  nome: 'AE Criativa 3D',
  instagram: 'https://www.instagram.com/aecriativa3d',
  instagramLabel: '@aecriativa3d',
}

// Faixa que passa abaixo do topo.
export const faixa3d = ['Chaveiros', 'Placas', 'Letreiros', 'Displays QR Code', 'Decoração', 'Brindes', 'Mascotes', 'Troféus', 'Lembrancinhas', 'Topos de bolo', 'Números de mesa', 'Porta-alianças']

// O que a gente imprime. `para` diz em qual filtro o item aparece em destaque.
// Itens com `destaque` viram um cartão largo e escuro, com uma miniatura da
// peça no lugar do ícone. A ordem fecha a grade de quatro colunas sem buracos.
export const itens3d = [
  {
    destaque: 'display',
    chip: 'Destaque · Empresas',
    titulo: 'Display "Siga e avalie"',
    texto: 'O QR Code do Instagram, do Google, do Pix ou do Wi-Fi em um suporte de balcão com a cara do negócio. Também na versão por aproximação (NFC).',
    para: ['empresas'],
  },
  { icone: 'chaveiro', titulo: 'Chaveiros', texto: 'Com a sua logo, o nome do evento ou o formato que você imaginar.', para: ['empresas', 'eventos'] },
  { icone: 'placa', titulo: 'Placas e letreiros', texto: 'Placa de balcão, de porta, de mesa ou o nome da marca em relevo.', para: ['empresas', 'eventos'] },
  { icone: 'luz', titulo: 'Logo com luz', texto: 'A sua marca iluminada por LED, para o balcão, a recepção ou a vitrine.', para: ['empresas'] },
  { icone: 'decoracao', titulo: 'Decoração', texto: 'Peças para vitrine, mesa, cenário e ambiente, na identidade da marca ou da festa.', para: ['empresas', 'eventos'] },
  { icone: 'brinde', titulo: 'Brindes personalizados', texto: 'Porta-cartão, porta-copos, abridor de garrafa e outros mimos para clientes, parceiros e equipe.', para: ['empresas'] },
  { icone: 'mascote', titulo: 'Mascote da marca', texto: 'O personagem ou o símbolo da empresa em miniatura, para o balcão ou para presentear. O nosso é o camaleão.', para: ['empresas'] },
  { icone: 'bolo', titulo: 'Topos de bolo', texto: 'Silhuetas, iniciais, nomes, idades e temas impressos para a mesa principal.', para: ['eventos'] },
  { icone: 'mesa', titulo: 'Números de mesa e marcadores', texto: 'Números e nomes dos convidados no mesmo tema do topo de bolo e das lembrancinhas.', para: ['eventos'] },
  {
    destaque: 'plaquinha',
    chip: 'Destaque · Eventos',
    titulo: 'Plaquinhas para fotos',
    texto: 'O @ e a hashtag do evento, frases e balões de fala para os convidados posarem. Rende foto, story e muito conteúdo.',
    para: ['eventos'],
  },
  { icone: 'cracha', titulo: 'Crachás', texto: 'Crachás e porta-crachás com nome e logo, para a equipe ou para os participantes.', para: ['empresas', 'eventos'] },
  { icone: 'trofeu', titulo: 'Troféus e medalhas', texto: 'Premiações sob medida para campeonatos, confraternizações e metas batidas.', para: ['empresas', 'eventos'] },
  { icone: 'lembranca', titulo: 'Lembrancinhas', texto: 'Com nome e data, para os convidados levarem um pedaço do dia para casa.', para: ['eventos'] },
  { icone: 'alianca', titulo: 'Porta-alianças', texto: 'Caixinhas e suportes personalizados para o momento das alianças.', para: ['eventos'] },
]

export const filtros3d = [
  { id: 'todos', nome: 'Tudo' },
  { id: 'empresas', nome: 'Para empresas' },
  { id: 'eventos', nome: 'Para eventos' },
]

// Prévia interativa ("Veja a sua marca virar peça").
// `pedido` é como a peça aparece na mensagem do WhatsApp.
// A primeira da lista é a que já vem selecionada.
export const formas3d = [
  { id: 'qrcode', nome: 'Placa QR Code', pedido: 'placa com QR Code' },
  { id: 'chaveiro', nome: 'Chaveiro', pedido: 'chaveiro' },
  { id: 'placa', nome: 'Placa', pedido: 'placa' },
]

// Cores de exemplo da prévia: topo da peça, lateral (camadas) e texto em relevo.
// `acento` é a cor dos detalhes sobre a placa branca do formato QR Code.
export const filamentos3d = [
  { id: 'roxo', nome: 'Roxo', topo: '#8B2CF5', lado: '#5B10B4', texto: '#FFFFFF', textoLado: '#CDB4F2', acento: '#7A12E0' },
  { id: 'preto', nome: 'Preto', topo: '#2C2638', lado: '#15121B', texto: '#C9A4FF', textoLado: '#6B3FB3', acento: '#16131D' },
  { id: 'branco', nome: 'Branco', topo: '#F4F1FA', lado: '#B9B1C9', texto: '#7A12E0', textoLado: '#4A0C8C', acento: '#16131D' },
  { id: 'dourado', nome: 'Dourado', topo: '#E3B341', lado: '#A67A12', texto: '#FFFFFF', textoLado: '#F1DCA0', acento: '#B8860B' },
  { id: 'rosa', nome: 'Rosa', topo: '#FF6FA5', lado: '#C7366F', texto: '#FFFFFF', textoLado: '#FFC7DB', acento: '#E0457F' },
  { id: 'azul', nome: 'Azul', topo: '#3D8BFF', lado: '#1B55B8', texto: '#FFFFFF', textoLado: '#BDD6FF', acento: '#1F6FEB' },
]

export const etapas3d = [
  { n: '01', titulo: 'Ideia', texto: 'Você conta o que precisa: a logo, um nome, o tema do evento ou só uma referência.' },
  { n: '02', titulo: 'Modelo 3D', texto: 'A gente desenha a peça no computador, no formato e no tamanho certos.' },
  { n: '03', titulo: 'Impressão', texto: 'A impressora constrói a peça camada por camada, na cor escolhida.' },
  { n: '04', titulo: 'Na sua mão', texto: 'Peça pronta para usar, presentear ou decorar.' },
]
