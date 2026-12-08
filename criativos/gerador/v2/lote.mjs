// Lote v2: 14/12/2026 a 05/01/2027 (feed) e stories com preço de 09/12 a 05/01.
// Ordem e conceitos em criativos/LOTE-V2-PLANO.md. Fotos novas: Google Flow (Nano Banana) com a foto do catálogo
// como referência; cada frasco foi conferido. Her Confession fica fora (o Flow escreve "CONFIDENCE" no frasco).
// Feed, carrossel e reel SEM preço; preço só em story.
const MARCA_FIM = (titulo) => ({
  marca: true, dur: 3.4, titulo,
  texto: 'Árabes originais e lacrados.<br>Entrega grátis ou retirada<br>em Governador Valadares.',
});
const nome = (n, m, l, num) =>
  `${num ? `<div class="num">${num}</div>` : ''}<div class="n">${n}</div><div class="m">${m}</div>${l ? `<div class="l">${l}</div>` : ''}`;
const cenaNome = (img, dur, n, m, l, extra = {}) => ({
  img, dur, zoom: extra.zoom || [1.0, 1.07], foco: extra.foco, textos: [
    ...(extra.gancho ? [{ html: `<span>${extra.gancho}</span>`, em: 0 }] : []),
    ...(extra.num ? [{ pos: 'topo', classe: 'nome', em: 0, html: `<div class="num">${extra.num}º</div>` }] : []),
    { pos: 'base', classe: 'nome', em: extra.gancho ? 1.2 : 0.15, html: nome(n, m, l) },
  ],
});
const cenaTexto = (img, dur, html, pos = 'base', extra = {}) => ({
  img, dur, zoom: extra.zoom || [1.06, 1.0], foco: extra.foco, textos: [{ pos, em: 0.1, html: `<span>${html}</span>` }],
});
const ORIG = ['selo', 'Original<br>e lacrado'];

export const LOTE = [
  // 14/12 reel: ranking
  {
    id: 'reel-v2-03-ranking', tipo: 'reel', capa: 1.2,
    trilha: { arquivo: 'arabe-fashion.mp3', inicio: 0, volume: 0.9 },
    cenas: [
      cenaTexto('prateleira.jpg', 2.4, 'Top 5 mais pedidos<br>da <b>Legare</b> 🏆', 'topo', { zoom: [1.0, 1.08] }),
      cenaNome('mao-yeah.jpg', 2.4, 'Yeah! Man', 'Maison Alhambra', 'fresco e <b>versátil</b>', { num: '5' }),
      cenaNome('mao-cdn-woman.jpg', 2.4, 'Club de Nuit<br>Woman', 'Armaf', 'elegante, <b>rosa</b> e patchouli', { num: '4', zoom: [1.06, 1.0] }),
      cenaNome('mao-9pm.jpg', 2.4, '9PM', 'Afnan', '<b>doce</b> e marcante', { num: '3' }),
      cenaNome('mao-yara.jpg', 2.4, 'Yara', 'Lattafa', '<b>doce</b> e cremoso', { num: '2', zoom: [1.06, 1.0] }),
      cenaNome('mao-asad.jpg', 2.8, 'Asad', 'Lattafa', 'âmbar, <b>café</b> e baunilha', { num: '1' }),
      MARCA_FIM('Qual é o seu<br>número 1? 👇'),
    ],
  },
  // 15/12 feed: Tharwah
  {
    id: 'feed-v2-03-tharwah', tipo: 'feed', layout: 'editorial', subPilula: true, img: 'tharwah-editorial.jpg', foco: '50% 100%',
    kicker: 'Lattafa', titulo: 'Tharwah Gold', tamTitulo: 112, sub: 'Lavanda · flores brancas · baunilha',
    atributos: [['estrela', 'Presença<br>marcante'], ['lua', 'Noite e<br>eventos'], ORIG],
  },
  // 16/12 carrossel: ocasiões
  {
    id: 'carrossel-v2-02-ocasioes', tipo: 'carrossel', slides: [
      { layout: 'capa', img: 'bandeja-3.jpg', kicker: 'Guia rápido', titulo: 'Um perfume pra<br>cada ocasião',
        sub: 'Do trabalho à festa.<br>Salva pra usar na hora de escolher.' },
      { layout: 'dica', img: 'trabalho-yeah.jpg', n: '01', titulo: 'Trabalho',
        texto: '<b>Yeah! Man</b>, da Maison Alhambra: maçã, gengibre e cedro. Fresco e discreto, agrada a sala toda.' },
      { layout: 'dica', img: 'mao-9pm.jpg', foco: '50% 40%', n: '02', titulo: 'Encontro',
        texto: '<b>9PM</b>, da Afnan: baunilha e âmbar com especiarias. Doce e marcante, fica na memória.' },
      { layout: 'dica', img: 'mao-atheeri.jpg', foco: '50% 40%', n: '03', titulo: 'Festa',
        texto: '<b>Atheeri</b>, da Lattafa: flor da paixão, orquídea e baunilha. Brilha na festa sem pesar.' },
      { layout: 'dica', img: 'mao-mayar.jpg', foco: '50% 40%', n: '04', titulo: 'Dia a dia',
        texto: '<b>Mayar</b>, da Lattafa: framboesa, lichia e peônia. Leve e alegre, do café ao passeio.' },
      { layout: 'dica', img: 'presente-aberto.jpg', foco: '50% 50%', n: '05', titulo: 'Presente',
        texto: '<b>Yara</b>, da Lattafa: doce, cremoso e floral. O presente que quase todo mundo ama.' },
      { layout: 'cta', titulo: 'Qual é a sua<br>ocasião?', texto: 'Conta pra gente que a Legare indica.<br>Entrega grátis ou retirada<br>em Governador Valadares.',
        rodape: 'Salve este post para escolher o seu' },
    ],
  },
  // 17/12 reel: pra ela
  {
    id: 'reel-v2-04-pra-ela', tipo: 'reel', capa: 1.0,
    trilha: { arquivo: 'luxo-pop.mp3', inicio: 0, volume: 0.9 },
    cenas: [
      cenaNome('mao-yara.jpg', 3.2, 'Yara', 'Lattafa', '<b>doce</b> e cremoso', { gancho: 'Doce, floral ou elegante?<br>Qual é <b>a dela</b>? 💛' }),
      cenaNome('mao-mayar.jpg', 2.6, 'Mayar', 'Lattafa', '<b>floral</b> e frutado', { zoom: [1.06, 1.0] }),
      cenaNome('mao-cdn-woman.jpg', 2.6, 'Club de Nuit<br>Woman', 'Armaf', '<b>elegante</b>, rosa e patchouli'),
      cenaNome('mao-durrat.jpg', 2.6, 'Durrat<br>Al Aroos', 'Al Wataniah', '<b>quente</b> e envolvente', { zoom: [1.06, 1.0] }),
      MARCA_FIM('Marca quem precisa<br>dessa dica 👇'),
    ],
  },
  // 18/12 feed: Musamam
  {
    id: 'feed-v2-04-musamam', tipo: 'feed', layout: 'editorial', subPilula: true, img: 'musamam-editorial.jpg', foco: '50% 100%', 
    kicker: 'Lattafa · White Intense', titulo: 'Musamam', sub: 'Coco · ylang-ylang · sândalo',
    atributos: [['gota', 'Cremoso e<br>luminoso'], ['relogio', 'Dia e<br>trabalho'], ORIG],
  },
  // 19/12 reel: presente sem errar
  {
    id: 'reel-v2-05-presente-sem-errar', tipo: 'reel', capa: 1.0,
    trilha: { arquivo: 'natal.mp3', inicio: 0, volume: 0.85 },
    cenas: [
      cenaTexto('presente-fechado.jpg', 2.6, 'Presente que<br><b>não tem erro</b> 🎁', 'topo', { zoom: [1.0, 1.08] }),
      cenaTexto('presente-aberto.jpg', 2.6, 'perfume árabe <b>original</b>…'),
      cenaTexto('yara-lacre.jpg', 2.4, 'lacrado de fábrica ✨', 'base', { zoom: [1.0, 1.07] }),
      cenaTexto('entrega-gv.jpg', 2.8, 'e entregue <b>grátis</b><br>em Governador Valadares'),
      MARCA_FIM('Garanta o seu<br>antes do Natal 🎄'),
    ],
  },
  // 20/12 feed: minis (não são todas originais de marca: sem "original e lacrado")
  {
    id: 'feed-v2-05-minis', tipo: 'feed', layout: 'editorial', subPilula: true, img: 'minis.jpg', foco: '50% 100%', veu: 30,
    kicker: 'Miniaturas 25 ml', titulo: 'Presente pequeno,<br>efeito grande', tamTitulo: 88, sub: 'Cabe na bolsa · cabe no amigo secreto',
    atributos: [['presente', 'Amigo<br>secreto'], ['gota', '25 ml<br>na bolsa'], ['caminhao', 'Entrega grátis<br>em GV']],
  },
  // 21/12 carrossel: fixação
  {
    id: 'carrossel-v2-03-fixacao', tipo: 'carrossel', slides: [
      { layout: 'capa', img: 'pulso-borrifo.jpg', kicker: 'Dica para salvar', titulo: 'Como fazer o perfume<br>durar o dia todo',
        sub: '5 hábitos simples.<br>Salva pra não esquecer.' },
      { layout: 'dica', img: 'hidratante.jpg', n: '01', titulo: 'Hidrate a pele antes',
        texto: 'Pele hidratada <b>segura</b> o perfume por mais tempo. Use um hidratante sem cheiro logo depois do banho.' },
      { layout: 'dica', img: 'pescoco-borrifo.jpg', foco: '50% 35%', n: '02', titulo: 'Pontos de pulsação',
        texto: 'Pescoço, atrás da orelha e dobra do braço: o calor do corpo <b>espalha</b> o cheiro ao longo do dia.' },
      { layout: 'dica', img: 'pulso-borrifo.jpg', foco: '50% 35%', n: '03', titulo: 'Não esfregue os pulsos',
        texto: 'Esfregar <b>apaga</b> as notas de saída e faz o perfume sumir mais rápido. Borrife e deixe secar sozinho.' },
      { layout: 'dica', img: 'roupa-borrifo.jpg', foco: '50% 35%', n: '04', titulo: 'Borrife na roupa',
        texto: 'Tecido segura o cheiro por horas. Um borrifo de longe na gola ou no cachecol <b>prolonga</b> o rastro. Teste antes em tecido claro.' },
      { layout: 'dica', img: 'asad-lote.jpg', n: '05', titulo: 'Guarde longe do sol',
        texto: 'Calor e luz <b>estragam</b> o perfume. Guarde na caixa, num lugar fresco e escuro, e nunca no banheiro.' },
      { layout: 'cta', titulo: 'Perfume bom<br>dura mais', texto: 'Árabes de alta concentração e fixação.<br>Entrega grátis ou retirada<br>em Governador Valadares.',
        rodape: 'Salve este post para lembrar' },
    ],
  },
  // 22/12 reel: pra ele
  {
    id: 'reel-v2-06-pra-ele', tipo: 'reel', capa: 1.0,
    trilha: { arquivo: 'arabe-fashion.mp3', inicio: 0, volume: 0.9 },
    cenas: [
      cenaNome('mao-asad.jpg', 3.2, 'Asad', 'Lattafa', 'âmbar, <b>café</b> e baunilha', { gancho: 'Os 4 que mais<br>rendem <b>elogio</b> nele 🔥' }),
      cenaNome('mao-asad-bourbon.jpg', 2.6, 'Asad Bourbon', 'Lattafa', 'baunilha e <b>cacau</b>', { zoom: [1.06, 1.0] }),
      cenaNome('mao-9pm.jpg', 2.6, '9PM', 'Afnan', '<b>doce</b> e marcante'),
      cenaNome('mao-yeah.jpg', 2.6, 'Yeah! Man', 'Maison Alhambra', '<b>fresco</b> e versátil', { zoom: [1.06, 1.0] }),
      MARCA_FIM('Qual deles é<br>a cara dele? 👇'),
    ],
  },
  // 23/12 feed: entrega GV
  {
    id: 'feed-v2-06-entrega-gv', tipo: 'feed', layout: 'editorial', subPilula: true, img: 'entrega-gv.jpg', foco: '50% 100%', veu: 30,
    kicker: 'Governador Valadares', titulo: 'Entrega grátis<br>em GV', tamTitulo: 100, sub: 'Ou retire com a gente',
    atributos: [['caminhao', 'Entrega<br>grátis'], ['presente', 'Pronto para<br>presentear'], ['selo', 'Originais<br>e lacrados']],
  },
  // 24/12 reel: ainda dá tempo
  {
    id: 'reel-v2-07-ainda-da-tempo', tipo: 'reel', capa: 1.0,
    trilha: { arquivo: 'natal.mp3', inicio: 0, volume: 0.85 },
    cenas: [
      cenaTexto('presente-fechado.jpg', 2.6, 'Ficou sem presente<br>de Natal? 😱', 'topo', { zoom: [1.0, 1.08] }),
      cenaTexto('entrega-gv.jpg', 2.4, '<b>ainda dá tempo!</b>'),
      cenaTexto('sacola-entrega.jpg', 2.8, 'presente pronto <b>hoje</b>:<br>entrega ou retirada em GV'),
      cenaTexto('presente-aberto.jpg', 2.6, 'original, lacrado<br>e pronto pra presentear ✨'),
      MARCA_FIM('Chama no WhatsApp<br>e resolve agora'),
    ],
  },
  // 25/12 feed: Feliz Natal
  {
    id: 'feed-v2-07-feliz-natal', tipo: 'feed', layout: 'editorial', subPilula: true, img: 'natal-mesa.jpg', foco: '50% 100%', veu: 30,
    kicker: 'Legare Essence', titulo: 'Feliz Natal', tamTitulo: 120, sub: 'Obrigado por fazer parte do nosso ano',
  },
  // 26/12 feed: Atheeri
  {
    id: 'feed-v2-08-atheeri', tipo: 'feed', layout: 'editorial', subPilula: true, img: 'atheeri-editorial.jpg', foco: '50% 100%',
    kicker: 'Lattafa', titulo: 'Atheeri', sub: 'Flor da paixão · orquídea · baunilha',
    atributos: [['gota', 'Suave e<br>feminino'], ['estrela', 'Dia e<br>encontros'], ORIG],
  },
  // 27/12 reel: parecem de nicho (sem "lembra": o catálogo não traz inspiração para esses quatro)
  {
    id: 'reel-v2-08-parecem-de-nicho', tipo: 'reel', capa: 1.0,
    trilha: { arquivo: 'arabe-fashion.mp3', inicio: 8, volume: 0.9 },
    cenas: [
      cenaNome('mao-afeef.jpg', 3.2, 'Afeef', 'Lattafa', 'pêssego, flores brancas<br>e <b>praliné</b>', { gancho: 'Árabes que parecem<br>perfume de <b>nicho</b> 👀' }),
      cenaNome('atheeri-editorial.jpg', 2.6, 'Atheeri', 'Lattafa', 'orquídea e <b>baunilha</b>', { zoom: [1.06, 1.0] }),
      cenaNome('mao-tharwah.jpg', 2.6, 'Tharwah Gold', 'Lattafa', 'lavanda e <b>flores brancas</b>'),
      cenaNome('mao-durrat.jpg', 2.6, 'Durrat<br>Al Aroos', 'Al Wataniah', 'almíscar e <b>açafrão</b>', { zoom: [1.06, 1.0] }),
      MARCA_FIM('Qual você sentiria<br>primeiro? 👇'),
    ],
  },
  // 28/12 carrossel: réveillon
  {
    id: 'carrossel-v2-04-reveillon', tipo: 'carrossel', slides: [
      { layout: 'capa', img: 'mao-atheeri.jpg', kicker: 'Réveillon', titulo: 'Qual perfume<br>combina com<br>a sua virada?',
        sub: 'Arrasta e descobre o seu ✨' },
      { layout: 'dica', img: 'praia-yeah.jpg', foco: '50% 40%', n: '01', titulo: 'Virada na praia',
        texto: '<b>Yeah! Man</b>: maçã, gengibre e cedro. Fresco para o calor e para a noite toda.' },
      { layout: 'dica', img: 'reveillon-9pm.jpg', foco: '50% 40%', n: '02', titulo: 'Festa até de manhã',
        texto: '<b>9PM</b>: baunilha e âmbar especiado. Doce, marcante e aguenta a pista.' },
      { layout: 'dica', img: 'reveillon-tharwah.jpg', foco: '50% 45%', n: '03', titulo: 'Jantar em família',
        texto: '<b>Tharwah Gold</b>: lavanda, flores brancas e baunilha. Elegante à mesa, sem exagero.' },
      { layout: 'dica', img: 'mao-durrat.jpg', foco: '50% 40%', n: '04', titulo: 'Virada a dois',
        texto: '<b>Durrat Al Aroos</b>: almíscar, açafrão e baunilha. Quente e envolvente.' },
      { layout: 'dica', img: 'reveillon-cdn-woman.jpg', foco: '50% 40%', n: '05', titulo: 'Look de brilho',
        texto: '<b>Club de Nuit Woman</b>: rosa e patchouli. Sofisticado como vestido de festa.' },
      { layout: 'cta', titulo: 'Escolheu<br>o seu?', texto: 'Garanta antes da virada.<br>Entrega grátis ou retirada<br>em Governador Valadares.',
        rodape: 'Marque quem vai virar o ano com você' },
    ],
  },
  // 29/12 feed: Asad Bourbon
  {
    id: 'feed-v2-09-asad-bourbon', tipo: 'feed', layout: 'editorial', subPilula: true, img: 'asad-bourbon-editorial.jpg', foco: '50% 100%',
    kicker: 'Lattafa', titulo: 'Asad Bourbon', tamTitulo: 112, sub: 'Baunilha · cacau · noz-moscada',
    atributos: [['relogio', 'Quente e<br>marcante'], ['lua', 'Noite e<br>encontros'], ORIG],
  },
  // 30/12 reel: brilhar na virada
  {
    id: 'reel-v2-09-brilhar-na-virada', tipo: 'reel', capa: 1.0,
    trilha: { arquivo: 'luxo-pop.mp3', inicio: 0, volume: 0.9 },
    cenas: [
      cenaNome('mao-atheeri.jpg', 3.2, 'Atheeri', 'Lattafa', 'floral e <b>luminoso</b>', { gancho: '4 perfumes pra<br><b>brilhar</b> na virada ✨' }),
      cenaNome('reveillon-tharwah.jpg', 2.6, 'Tharwah Gold', 'Lattafa', '<b>elegante</b> à mesa', { zoom: [1.06, 1.0] }),
      cenaNome('reveillon-9pm.jpg', 2.6, '9PM', 'Afnan', '<b>marcante</b> na festa'),
      cenaNome('reveillon-cdn-woman.jpg', 2.6, 'Club de Nuit<br>Woman', 'Armaf', '<b>sofisticado</b> e romântico', { zoom: [1.06, 1.0] }),
      MARCA_FIM('Escolha o seu<br>pra 2027 🥂'),
    ],
  },
  // 31/12 feed: Feliz Ano Novo
  {
    id: 'feed-v2-10-feliz-ano-novo', tipo: 'feed', layout: 'editorial', subPilula: true, img: 'reveillon-tharwah.jpg', foco: '50% 70%', veu: 30,
    kicker: 'Legare Essence', titulo: 'Feliz 2027', tamTitulo: 120, sub: 'Que o ano novo tenha o seu perfume',
  },
  // 01/01 feed: Mayar
  {
    id: 'feed-v2-11-mayar', tipo: 'feed', layout: 'editorial', subPilula: true, img: 'mayar-editorial.jpg', foco: '50% 100%',
    kicker: 'Lattafa · Natural Intense', titulo: 'Mayar', sub: 'Framboesa · lichia · peônia',
    atributos: [['gota', 'Leve e<br>alegre'], ['estrela', 'Dia e<br>passeios'], ORIG],
  },
  // 02/01 reel: mais pedidos de 2026
  {
    id: 'reel-v2-10-mais-pedidos-2026', tipo: 'reel', capa: 1.2,
    trilha: { arquivo: 'luxo-pop.mp3', inicio: 6, volume: 0.9 },
    cenas: [
      cenaTexto('prateleira.jpg', 2.4, 'Os mais pedidos<br>de <b>2026</b> na Legare 🏆', 'topo', { zoom: [1.0, 1.08] }),
      cenaNome('yeah-editorial.jpg', 2.4, 'Yeah! Man', 'Maison Alhambra', null, { num: '5', foco: '50% 70%' }),
      cenaNome('reveillon-cdn-woman.jpg', 2.4, 'Club de Nuit<br>Woman', 'Armaf', null, { num: '4', zoom: [1.06, 1.0] }),
      cenaNome('reveillon-9pm.jpg', 2.4, '9PM', 'Afnan', null, { num: '3' }),
      cenaNome('presente-aberto.jpg', 2.4, 'Yara', 'Lattafa', null, { num: '2', zoom: [1.06, 1.0] }),
      cenaNome('asad-editorial.jpg', 2.8, 'Asad', 'Lattafa', 'o <b>número 1</b> de 2026', { num: '1', foco: '50% 80%' }),
      MARCA_FIM('Obrigado por<br>2026 💛'),
    ],
  },
  // 03/01 feed: Yeah! Man
  {
    id: 'feed-v2-12-yeah', tipo: 'feed', layout: 'editorial', subPilula: true, img: 'yeah-editorial.jpg', foco: '50% 100%',
    kicker: 'Maison Alhambra', titulo: 'Yeah! Man', sub: 'Maçã · gengibre · cedro',
    atributos: [['gota', 'Fresco e<br>versátil'], ['relogio', 'Dia e<br>trabalho'], ORIG],
  },
  // 04/01 carrossel: árabe x importado (sem números de preço)
  {
    id: 'carrossel-v2-05-arabe-x-importado', tipo: 'carrossel', slides: [
      { layout: 'capa', img: 'prateleira.jpg', kicker: 'Vale a pena?', titulo: 'Perfume árabe<br>x importado',
        sub: '4 pontos para comparar<br>antes de escolher.' },
      { layout: 'dica', img: 'asad-editorial.jpg', foco: '50% 75%', n: '01', titulo: 'Concentração',
        texto: 'Muitos árabes são <b>Eau de Parfum</b>, com boa concentração de essência. Menos borrifos, mais presença.' },
      { layout: 'dica', img: 'maleka-borrifo.jpg', n: '02', titulo: 'Fixação',
        texto: 'Bases de âmbar, baunilha e madeiras <b>seguram</b> o cheiro por horas na pele e na roupa.' },
      { layout: 'dica', img: 'bandeja-3.jpg', n: '03', titulo: 'Preço justo',
        texto: 'Você paga pelo perfume, não pela fama da grife. Dá para ter <b>mais de um</b> pelo valor de um importado.' },
      { layout: 'dica', img: 'yara-lacre.jpg', n: '04', titulo: 'Original de verdade',
        texto: 'Árabe original é perfume de marca: Lattafa, Armaf, Afnan. <b>Lacrado</b> de fábrica, com lote na caixa.' },
      { layout: 'cta', titulo: 'Árabe original<br>é aqui', texto: 'Lattafa, Armaf, Afnan e Maison Alhambra.<br>Entrega grátis ou retirada<br>em Governador Valadares.',
        rodape: 'Salve este post para comparar depois' },
    ],
  },
  // 05/01 reel: perfume assinatura
  {
    id: 'reel-v2-11-perfume-assinatura', tipo: 'reel', capa: 1.0,
    trilha: { arquivo: 'luxo-pop.mp3', inicio: 0, volume: 0.9 },
    cenas: [
      cenaTexto('bandeja-3.jpg', 2.8, 'Comece 2027 com o seu<br><b>perfume assinatura</b> ✨', 'topo', { zoom: [1.0, 1.08] }),
      cenaNome('mao-yara.jpg', 2.4, 'Yara', 'Lattafa', 'se você é <b>doce</b>'),
      cenaNome('mao-asad.jpg', 2.4, 'Asad', 'Lattafa', 'se você é <b>marcante</b>', { zoom: [1.06, 1.0] }),
      cenaNome('trabalho-yeah.jpg', 2.4, 'Yeah! Man', 'Maison Alhambra', 'se você é <b>leve</b>'),
      cenaNome('mao-atheeri.jpg', 2.4, 'Atheeri', 'Lattafa', 'se você é <b>romântica</b>', { zoom: [1.06, 1.0] }),
      MARCA_FIM('Conta o seu estilo<br>que a gente indica 💬'),
    ],
  },
];

// ------------------------------------------------------------------ stories com preço: 2 por dia, 09/12 a 05/01
// Preços de frontend/src/data/catalogo.js (08/12/2026). "Última unidade" só no Maleka (estoque 1): tirar se vender.
const PROD = {
  asad: ['Asad', 'Lattafa · 100 ml', 249.9, 'produto:asad'],
  yara: ['Yara', 'Lattafa · 100 ml', 229.9, 'produto:yara'],
  maleka: ['Club de Nuit Maleka', 'Armaf · 105 ml', 299.9, 'produto:club-de-nuit-maleka'],
  '9pm': ['9PM', 'Afnan · 100 ml', 299.9, 'produto:9pm'],
  cdnw: ['Club de Nuit Woman', 'Armaf · 105 ml', 299.9, 'produto:club-de-nuit-woman'],
  yeah: ['Yeah! Man', 'Maison Alhambra · 100 ml', 227.9, 'produto:yeah'],
  bourbon: ['Asad Bourbon', 'Lattafa · 100 ml', 299.9, 'produto:asad-bourbon'],
  mayar: ['Mayar', 'Lattafa · Natural Intense · 100 ml', 229.9, 'produto:mayar-natural-intense'],
  durrat: ['Durrat Al Aroos', 'Al Wataniah · 100 ml', 229.9, 'produto:durrat-al-aroos'],
  musamam: ['Musamam', 'Lattafa · White Intense · 100 ml', 299.9, 'produto:musamam-white-intense'],
  tharwah: ['Tharwah Gold', 'Lattafa · 100 ml', 349.9, 'produto:tharwah-gold'],
  atheeri: ['Atheeri', 'Lattafa · 100 ml', 449.9, 'produto:atheeri'],
  afeef: ['Afeef', 'Lattafa · 100 ml', 459.9, 'produto:afeef'],
  mini: ['Miniaturas', 'Inspiradas · 25 ml', 79.9, 'minis.jpg', 'Cada uma · várias fragrâncias · pronta entrega'],
};
// [n, data, produto, foto (null = foto do catálogo), selo]; 01 a 03 são da amostra (pecas.mjs)
export const STORIES_AGENDA = [
  ['04', '10/12', '9pm', 'mao-9pm.jpg', 'Pronta entrega'],
  ['05', '11/12', 'cdnw', null, 'Presente de Natal'],
  ['06', '11/12', 'yeah', 'mao-yeah.jpg', 'Pronta entrega'],
  ['07', '12/12', 'bourbon', null, 'Pronta entrega'],
  ['08', '12/12', 'mayar', null, 'Presente de Natal'],
  ['09', '13/12', 'tharwah', null, 'Pronta entrega'],
  ['10', '13/12', 'durrat', null, 'Presente de Natal'],
  ['11', '14/12', 'asad', 'mao-asad.jpg', 'Mais pedido'],
  ['12', '14/12', 'atheeri', null, 'Pronta entrega'],
  ['13', '15/12', 'musamam', null, 'Pronta entrega'],
  ['14', '15/12', 'yara', 'mao-yara.jpg', 'Mais pedido'],
  ['15', '16/12', 'afeef', null, 'Pronta entrega'],
  ['16', '16/12', 'mini', null, 'Amigo secreto'],
  ['17', '17/12', 'mayar', 'mao-mayar.jpg', 'Presente de Natal'],
  ['18', '17/12', 'maleka', 'maleka-borrifo.jpg', 'Última unidade'],
  ['19', '18/12', 'musamam', 'musamam-editorial.jpg', 'Pronta entrega'],
  ['20', '18/12', '9pm', null, 'Presente de Natal'],
  ['21', '19/12', 'yara', 'presente-aberto.jpg', 'Presente de Natal'],
  ['22', '19/12', 'asad', null, 'Entrega grátis em GV'],
  ['23', '20/12', 'mini', null, 'Presente de Natal'],
  ['24', '20/12', 'cdnw', 'mao-cdn-woman.jpg', 'Presente de Natal'],
  ['25', '21/12', 'tharwah', 'tharwah-editorial.jpg', 'Pronta entrega'],
  ['26', '21/12', 'yeah', null, 'Presente de Natal'],
  ['27', '22/12', 'bourbon', 'mao-asad-bourbon.jpg', 'Presente de Natal'],
  ['28', '22/12', 'durrat', 'mao-durrat.jpg', 'Pronta entrega'],
  ['29', '23/12', 'atheeri', 'atheeri-editorial.jpg', 'Entrega grátis em GV'],
  ['30', '23/12', 'yara', null, 'Entrega grátis em GV'],
  ['31', '24/12', 'asad', 'asad-editorial.jpg', 'Presente pronto hoje'],
  ['32', '24/12', 'mayar', 'mayar-editorial.jpg', 'Presente pronto hoje'],
  ['33', '25/12', 'afeef', 'mao-afeef.jpg', 'Feliz Natal'],
  ['34', '25/12', 'tharwah', 'natal-mesa.jpg', 'Feliz Natal'],
  ['35', '26/12', 'atheeri', 'mao-atheeri.jpg', 'Para o Réveillon'],
  ['36', '26/12', '9pm', 'reveillon-9pm.jpg', 'Para o Réveillon'],
  ['37', '27/12', 'musamam', null, 'Pronta entrega'],
  ['38', '27/12', 'cdnw', 'reveillon-cdn-woman.jpg', 'Para o Réveillon'],
  ['39', '28/12', 'yeah', 'praia-yeah.jpg', 'Para o Réveillon'],
  ['40', '28/12', 'durrat', null, 'Para o Réveillon'],
  ['41', '29/12', 'bourbon', 'asad-bourbon-editorial.jpg', 'Pronta entrega'],
  ['42', '29/12', 'tharwah', 'reveillon-tharwah.jpg', 'Para o Réveillon'],
  ['43', '30/12', 'asad', 'mao-asad.jpg', 'Para o Réveillon'],
  ['44', '30/12', 'afeef', null, 'Pronta entrega'],
  ['45', '31/12', 'atheeri', null, 'Para o Réveillon'],
  ['46', '31/12', 'yara', 'mao-yara.jpg', 'Pronta entrega'],
  ['47', '01/01', 'mayar', 'mao-mayar.jpg', 'Feliz 2027'],
  ['48', '01/01', '9pm', 'mao-9pm.jpg', 'Feliz 2027'],
  ['49', '02/01', 'cdnw', null, 'Mais pedido'],
  ['50', '02/01', 'yeah', 'yeah-editorial.jpg', 'Mais pedido'],
  ['51', '03/01', 'musamam', 'musamam-editorial.jpg', 'Pronta entrega'],
  ['52', '03/01', 'mini', null, 'Pronta entrega'],
  ['53', '04/01', 'durrat', 'mao-durrat.jpg', 'Perfume assinatura'],
  ['54', '04/01', 'bourbon', null, 'Pronta entrega'],
  ['55', '05/01', 'asad', null, 'Perfume assinatura'],
  ['56', '05/01', 'atheeri', 'atheeri-editorial.jpg', 'Perfume assinatura'],
];
export const STORIES = STORIES_AGENDA.map(([n, data, k, foto, selo]) => {
  const [nome_, marca, preco, img, cond] = PROD[k];
  const catalogo = !foto && img.startsWith('produto:');
  return {
    id: `story-v2-${n}-${k}`, tipo: 'story', layout: 'storyPreco', img: foto || img, data,
    foco: catalogo ? '50% 55%' : '50% 50%', nome: nome_, marca, preco, selo, ...(cond ? { cond } : {}),
  };
});
