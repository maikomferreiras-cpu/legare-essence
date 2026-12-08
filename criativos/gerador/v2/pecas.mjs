// Peças do lote v2. Fotos em criativos/fotos/ (Google Flow, Nano Banana, a partir das fotos do catálogo)
// ou 'produto:<arquivo>' para a foto do catálogo do site. Feed, carrossel e reel SEM preço; preço só em story.
import { LOTE, STORIES } from './lote.mjs';

const MARCA_FIM = (titulo) => ({
  marca: true, dur: 3.4, titulo,
  texto: 'Árabes originais e lacrados.<br>Entrega grátis ou retirada<br>em Governador Valadares.',
});

const AMOSTRA = [
  // ---------------------------------------------------------------- reels
  {
    id: 'reel-v2-01-lembram-importados', tipo: 'reel', capa: 1.4,
    trilha: { arquivo: 'arabe-fashion.mp3', inicio: 0, volume: 0.9 },
    cenas: [
      { img: 'mao-asad.jpg', dur: 3.8, zoom: [1.0, 1.08], textos: [
        { html: '<span>Árabes <b>originais</b> que<br>lembram importados<br>caríssimos 👀</span>', em: 0 },
        { pos: 'base', classe: 'nome', em: 1.3, html: '<div class="n">Asad</div><div class="m">Lattafa</div><div class="l">lembra <b>Sauvage Elixir</b></div>' },
      ] },
      { img: 'mao-9pm.jpg', dur: 3.0, zoom: [1.06, 1.0], textos: [
        { pos: 'base', classe: 'nome', em: 0.15, html: '<div class="n">9PM</div><div class="m">Afnan</div><div class="l">lembra <b>Ultra Male</b></div>' },
      ] },
      { img: 'mao-yeah.jpg', dur: 3.0, zoom: [1.0, 1.07], textos: [
        { pos: 'base', classe: 'nome', em: 0.15, html: '<div class="n">Yeah! Man</div><div class="m">Maison Alhambra</div><div class="l">lembra <b>Y Eau de Parfum</b></div>' },
      ] },
      { img: 'mao-cdn-woman.jpg', dur: 3.0, zoom: [1.06, 1.0], textos: [
        { pos: 'base', classe: 'nome', em: 0.15, html: '<div class="n">Club de Nuit<br>Woman</div><div class="m">Armaf</div><div class="l">lembra <b>Coco Mademoiselle</b></div>' },
      ] },
      MARCA_FIM('Qual você levaria? 👇'),
    ],
  },
  {
    id: 'reel-v2-02-golpe-dos-arabes', tipo: 'reel', capa: 1.2,
    trilha: { arquivo: 'luxo-pop.mp3', inicio: 0, volume: 0.9 },
    cenas: [
      { img: 'mao-yara.jpg', dur: 3.0, zoom: [1.0, 1.08], textos: [
        { html: '<span>O golpe dos<br>perfumes árabes 😅</span>', em: 0 },
        { pos: 'base', em: 1.0, html: '<span>você começa com <b>um</b>…</span>' },
      ] },
      { img: 'bandeja-3.jpg', dur: 2.8, zoom: [1.07, 1.0], textos: [
        { pos: 'base', em: 0.1, html: '<span>aí vem o segundo…<br>o terceiro…</span>' },
      ] },
      { img: 'prateleira.jpg', dur: 3.4, zoom: [1.0, 1.1], textos: [
        { em: 0.1, html: '<span>quando vê,<br>virou <b>coleção</b> 🥲</span>' },
      ] },
      MARCA_FIM('Comece a sua<br>com a gente ✨'),
    ],
  },

  // ---------------------------------------------------------------- feed (sem preço)
  {
    id: 'feed-v2-01-asad', tipo: 'feed', layout: 'editorial', img: 'asad-editorial.jpg', foco: '50% 100%',
    kicker: 'Lattafa', titulo: 'Asad', sub: 'Âmbar · café · baunilha',
    atributos: [['relogio', 'Alta<br>fixação'], ['lua', 'Noite e<br>dias frios'], ['selo', 'Original<br>e lacrado']],
  },
  {
    id: 'feed-v2-02-natal', tipo: 'feed', layout: 'editorial', img: 'natal-yara-cdn.jpg', foco: '50% 100%',
    kicker: 'Presente de Natal', titulo: 'Ela vai lembrar<br>de você', tamTitulo: 96, sub: 'Yara · Club de Nuit Woman',
    atributos: [['presente', 'Pronto para<br>presentear'], ['selo', 'Originais<br>e lacrados'], ['caminhao', 'Entrega grátis<br>em GV']],
  },

  // ---------------------------------------------------------------- carrossel (sem preço)
  {
    id: 'carrossel-v2-01-original', tipo: 'carrossel', slides: [
      { layout: 'capa', img: 'yara-lacre.jpg', kicker: 'Antes de comprar', titulo: 'Seu perfume árabe<br>é original?',
        sub: '5 sinais para conferir antes de pagar.<br>Salva para não cair em golpe.' },
      { layout: 'dica', img: 'yara-lacre.jpg', n: '01', titulo: 'Lacre de fábrica',
        texto: 'Celofane <b>justinho</b>, liso, com a aba de abrir. Plástico folgado, amassado ou com cola aparente é alerta.' },
      { layout: 'dica', img: 'asad-lote.jpg', n: '02', titulo: 'Lote e código',
        texto: 'Confira o código de lote e o código de barras na caixa. Caixa sem nenhuma etiqueta ou com impressão borrada é sinal ruim.' },
      { layout: 'dica', img: 'produto:asad', foco: '50% 45%', n: '03', titulo: 'Acabamento de joia',
        texto: 'Tampa firme e pesada, emblema bem encaixado, letras nítidas. <b>Rebarba</b> e dourado descascando denunciam.' },
      { layout: 'dica', img: 'maleka-borrifo.jpg', n: '04', titulo: 'Borrifada fina',
        texto: 'O original solta uma névoa <b>fina e uniforme</b>. Jato que pinga ou falha é válvula de baixa qualidade.' },
      { layout: 'dica', img: 'produto:yara', foco: '50% 45%', n: '05', titulo: 'Loja que mostra a cara',
        texto: 'Compre de quem tem endereço, WhatsApp e clientes reais. Preço <b>muito</b> abaixo do mercado é o maior alerta.' },
      { layout: 'cta', titulo: 'Aqui é tudo<br>original', texto: 'Na Legare, cada perfume chega lacrado.<br>Entrega grátis ou retirada<br>em Governador Valadares.' },
    ],
  },

  // ---------------------------------------------------------------- stories (com preço)
  { id: 'story-v2-01-asad', tipo: 'story', layout: 'storyPreco', img: 'produto:asad', foco: '50% 55%',
    nome: 'Asad', marca: 'Lattafa · 100 ml', preco: 249.9, selo: 'Pronta entrega' },
  { id: 'story-v2-02-maleka', tipo: 'story', layout: 'storyPreco', img: 'produto:club-de-nuit-maleka', foco: '50% 55%',
    nome: 'Club de Nuit Maleka', marca: 'Armaf · 105 ml', preco: 299.9, selo: 'Última unidade' },
  { id: 'story-v2-03-yara', tipo: 'story', layout: 'storyPreco', img: 'produto:yara', foco: '50% 55%',
    nome: 'Yara', marca: 'Lattafa · 100 ml', preco: 229.9, selo: 'Presente de Natal' },
];

export const PECAS = [...AMOSTRA, ...LOTE, ...STORIES];
