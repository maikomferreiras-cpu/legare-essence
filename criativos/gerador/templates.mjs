// Templates HTML dos criativos da Legare Essence.
// Cada função recebe os dados já resolvidos (produtos com foto, preço etc.) e devolve o HTML da tela.
// Tamanhos: feed/carrossel 1080x1350, story/reel 1080x1920.

export const TAMANHOS = { feed: [1080, 1350], carrossel: [1080, 1350], story: [1080, 1920], reel: [1080, 1920] };

export const WHATS = '(33) 99805-6536';

export const fmt = (v) => 'R$ ' + Number(v).toFixed(2).replace('.', ',');
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// permite *destaque* em dourado e quebra de linha com |
const rich = (s = '') => esc(s).replace(/\*(.+?)\*/g, '<span class="dourado">$1</span>').replace(/\|/g, '<br>');

// Logo oficial (foto de perfil da página, recortada em círculo): gerador/logo.png
const LOGO = new URL('./logo.png', import.meta.url).href;
export function logo(tam = 90) {
  return `<img src="${LOGO}" width="${tam}" height="${tam}" style="display:block;border-radius:50%;box-shadow:0 6px 18px -6px rgba(0,0,0,.45)">`;
}

function topo({ y = 64, tam = 86, kicker = 'Árabes originais · Governador Valadares' } = {}) {
  return `<div class="topo" style="top:${y}px">${logo(tam)}
    <div class="marca">LEGARE ESSENCE</div>
    ${kicker ? `<div class="kicker">${rich(kicker)}</div>` : ''}</div>`;
}

function arco(img, { top, w, h }) {
  return `<div class="arco-borda" style="top:${top - 14}px;width:${w + 28}px;height:${h + 28}px"></div>
  <div class="arco" style="top:${top}px;width:${w}px;height:${h}px"><img src="${img}"></div>`;
}

const ENTREGA = 'Entrega <b>grátis</b> em GV · Pix ou cartão';

// ---------------------------------------------------------------- produto (feed / story / slide)
// opções: rotulo (substitui o kicker), texto (frase em itálico), selo {grande, pequeno}, pagina "2/9"
export function produto(p, o = {}, formato = 'feed') {
  const story = formato === 'story';
  const nomeTam = story ? 118 : 100;
  const L = story
    ? { topo: 150, arco: { top: 380, w: 700, h: 760 }, marca: 1190, nome: 1232, notas: 1356, texto: 1412, preco: 1500, rodape: 1610 }
    : { topo: 62, arco: { top: 300, w: 640, h: 600 }, marca: 940, nome: 976, notas: 1082, texto: null, preco: 1140, rodape: 1252 };
  if (!story && o.texto) { L.notas = 1078; L.texto = 1124; L.preco = 1168; L.rodape = 1268; L.arco.h = 580; L.marca = 920; L.nome = 956; }
  const kicker = o.rotulo ? null : (o.kicker ?? 'Árabes originais · Governador Valadares');
  return `<div class="tela creme moldura">
    ${topo({ y: L.topo, kicker, tam: story ? 132 : 92 })}
    ${o.rotulo ? `<div style="position:absolute;top:${story ? 300 : 196}px;left:80px;right:80px;text-align:center">
        <div class="nome" data-fit="880" style="font-size:${story ? 64 : 56}px;font-style:italic;font-weight:500;color:var(--marrom)">${rich(o.rotulo)}</div></div>` : ''}
    ${arco(p.img, L.arco)}
    ${o.selo ? `<div class="selo" style="top:${L.arco.top + 40}px;right:${story ? 120 : 130}px"><b>${esc(o.selo.grande)}</b><span>${esc(o.selo.pequeno)}</span></div>` : ''}
    <div class="label-marca" style="position:absolute;left:0;right:0;top:${L.marca}px">${esc(p.marca)} · ${p.ml}ml${p.genero === 'masculino' ? ' · masculino' : p.genero === 'feminino' ? ' · feminino' : ''}</div>
    <div class="nome" data-fit="900" style="position:absolute;left:0;right:0;top:${L.nome}px;font-size:${nomeTam}px">${esc(p.nome)}</div>
    <div class="notas" style="position:absolute;left:0;right:0;top:${L.notas}px">${esc(p.curto)}</div>
    ${L.texto ? `<div class="italico" data-fit="900" style="position:absolute;left:60px;right:60px;top:${L.texto}px;text-align:center;font-size:${story ? 44 : 34}px;color:var(--marrom)">${rich(o.texto || p.gancho)}</div>` : ''}
    <div style="position:absolute;left:0;right:0;top:${L.preco}px;text-align:center"><span class="preco">${fmt(p.preco)}</span></div>
    <div class="rodape" style="top:${L.rodape}px">${story ? ENTREGA + `<br><span style="display:inline-block;margin-top:14px">WhatsApp <b>${WHATS}</b></span>` : ENTREGA}</div>
    ${o.pagina ? `<div style="position:absolute;right:70px;top:70px;font-size:20px;letter-spacing:.2em;font-weight:600;color:var(--ouro)">${o.pagina}</div>` : ''}
  </div>`;
}

// ---------------------------------------------------------------- anúncio / capa de carrossel
// o: {kicker, titulo, sub, fotos:[img...], itens:[...], rodape, seta}
export function anuncio(o, formato = 'feed') {
  const story = formato === 'story';
  const H = story ? 1920 : 1350;
  const fotos = (o.fotos || []).map((f) => f.img || f);
  const yTit = story ? 410 : 230;
  const yFotos = story ? 920 : 640;
  const hF = story ? 620 : 470;
  const lados = fotos.length === 3
    ? [{ img: fotos[1], x: -300, w: 330, h: hF * .78, y: yFotos + hF * .18 }, { img: fotos[2], x: 300, w: 330, h: hF * .78, y: yFotos + hF * .18 }, { img: fotos[0], x: 0, w: 420, h: hF, y: yFotos }]
    : fotos.length === 2
      ? [{ img: fotos[0], x: -200, w: 380, h: hF, y: yFotos }, { img: fotos[1], x: 200, w: 380, h: hF, y: yFotos }]
      : fotos.map((img) => ({ img, x: 0, w: 520, h: hF, y: yFotos }));
  const arcos = lados.map((f) => `<div class="arco" style="top:${f.y}px;width:${f.w}px;height:${f.h}px;margin-left:${f.x}px;border:3px solid var(--creme);outline:2px solid var(--ouro)"><img src="${f.img}"></div>`).join('');
  return `<div class="tela creme moldura">
    ${topo({ y: story ? 150 : 62, tam: story ? 132 : 92, kicker: o.kicker ?? 'Árabes originais · Governador Valadares' })}
    <div style="position:absolute;left:70px;right:70px;top:${yTit}px;text-align:center">
      <div class="nome" style="font-size:${o.tamTitulo || (story ? 118 : 96)}px;line-height:.98">${rich(o.titulo)}</div>
      ${o.sub ? `<div class="ornamento" style="margin:26px 0 22px;font-size:26px">✦</div>
      <div style="font-size:${story ? 36 : 29}px;line-height:1.45;font-weight:500;color:var(--marrom)">${rich(o.sub)}</div>` : ''}
    </div>
    ${arcos}
    ${o.itens ? `<div style="position:absolute;left:0;right:0;top:${story ? 1530 : 1150}px;display:flex;justify-content:center;gap:18px;flex-wrap:wrap">
      ${o.itens.map((t) => `<span style="border:1.5px solid var(--ouro);border-radius:999px;padding:12px 24px;font-size:${story ? 25 : 21}px;font-weight:600;letter-spacing:.06em;color:var(--marrom);background:rgba(255,255,255,.35)">${rich(t)}</span>`).join('')}
    </div>` : ''}
    ${o.faixa ? `<div class="faixa" style="bottom:${story ? 260 : 64}px">${rich(o.faixa)}</div>` : ''}
    ${o.seta ? `<div style="position:absolute;right:78px;bottom:78px;font-size:22px;letter-spacing:.24em;font-weight:700;color:var(--ouro)">ARRASTA →</div>` : ''}
  </div>`;
}

// ---------------------------------------------------------------- grade de produtos / miniaturas
// o: {kicker, titulo, sub, itens:[{img,nome,preco?,linha?}], colunas, rodape, pagina}
export function grade(o, formato = 'feed') {
  const story = formato === 'story';
  const cols = o.colunas || 3;
  const n = o.itens.length;
  const linhas = Math.ceil(n / cols);
  const W = 1080, gap = 22, margem = 80;
  const cw = (W - margem * 2 - gap * (cols - 1)) / cols;
  const topoGrade = story ? 620 : (o.sub ? 380 : 330);
  const espaco = (story ? 1520 : 1215) - topoGrade;
  const ch = Math.min(cw * (linhas === 1 ? 2.0 : 1.25), (espaco - gap * (linhas - 1)) / linhas);
  const cards = o.itens.map((it) => `<div style="width:${cw}px;height:${ch}px;position:relative;border-radius:${cw / 2}px ${cw / 2}px 12px 12px;overflow:hidden;outline:2px solid var(--ouro);outline-offset:5px">
      <img src="${it.img}" style="width:100%;height:100%;object-fit:cover">
      <div style="position:absolute;left:0;right:0;bottom:0;padding:${cols > 2 ? 40 : 60}px 10px 14px;background:linear-gradient(transparent,rgba(10,8,6,.88));text-align:center;color:#fbf3e2">
        ${it.linha ? `<div style="font-size:${cols > 2 ? 13 : 17}px;letter-spacing:.2em;text-transform:uppercase;color:var(--ouro2);font-weight:600">${esc(it.linha)}</div>` : ''}
        <div class="serif" data-fit="${cw - 20}" style="font-size:${cols > 2 ? 34 : 46}px;font-weight:600;line-height:1">${esc(it.nome)}</div>
        ${it.preco && !o.semPreco ? `<div style="font-size:${cols > 2 ? 20 : 26}px;font-weight:700;color:var(--ouro2);margin-top:4px">${fmt(it.preco)}</div>` : ''}
      </div></div>`).join('');
  return `<div class="tela creme moldura">
    ${topo({ y: story ? 150 : 62, tam: story ? 132 : 84, kicker: o.kicker ?? 'Árabes originais · Governador Valadares' })}
    <div style="position:absolute;left:70px;right:70px;top:${story ? 410 : 222}px;text-align:center">
      <div class="nome" data-fit="940" style="font-size:${story ? 92 : 74}px">${rich(o.titulo)}</div>
      ${o.sub ? `<div style="font-size:${story ? 30 : 25}px;margin-top:14px;font-weight:500">${rich(o.sub)}</div>` : ''}
    </div>
    <div style="position:absolute;left:${margem}px;right:${margem}px;top:${topoGrade}px;display:flex;flex-wrap:wrap;gap:${gap}px;justify-content:center">${cards}</div>
    <div class="rodape" style="top:${story ? 1580 : 1262}px">${o.rodape ? rich(o.rodape) : ENTREGA}</div>
    ${o.pagina ? `<div style="position:absolute;right:70px;top:70px;font-size:20px;letter-spacing:.2em;font-weight:600;color:var(--ouro)">${o.pagina}</div>` : ''}
  </div>`;
}

// ---------------------------------------------------------------- "cardápio" com todos os preços
export function cardapio(o, formato = 'feed') {
  const story = formato === 'story';
  const fs = story ? 38 : 31;
  const linhas = o.itens.map((p) => `<div style="display:flex;align-items:baseline;gap:14px;font-size:${fs}px;line-height:1.1">
      <span class="serif" style="font-weight:600;font-size:${fs * 1.28}px;color:var(--preto);white-space:nowrap">${esc(p.nome)}</span>
      <span style="font-size:${fs * .55}px;letter-spacing:.16em;text-transform:uppercase;color:var(--ouro);font-weight:600;white-space:nowrap">${esc(p.marca)}</span>
      <span style="flex:1;border-bottom:2px dotted rgba(184,145,63,.6);transform:translateY(-6px)"></span>
      <span style="font-weight:700;white-space:nowrap">${fmt(p.preco)}</span></div>`).join('');
  return `<div class="tela creme moldura">
    ${topo({ y: story ? 150 : 62, tam: story ? 132 : 84, kicker: o.kicker ?? 'Árabes originais · Governador Valadares' })}
    <div class="nome" style="position:absolute;left:0;right:0;top:${story ? 360 : 222}px;font-size:${story ? 96 : 76}px">${rich(o.titulo)}</div>
    <div style="position:absolute;left:110px;right:110px;top:${story ? 520 : 330}px;display:flex;flex-direction:column;gap:${story ? 16 : 17}px">${linhas}</div>
    <div class="rodape" style="top:${story ? 1560 : 1252}px">${o.rodape ? rich(o.rodape) : 'Originais · 100ml · ' + ENTREGA}</div>
  </div>`;
}

// ---------------------------------------------------------------- como comprar / slide final
export function comoComprar(o = {}, formato = 'feed') {
  const story = formato === 'story';
  const passos = o.passos || [
    ['Escolha o seu', 'Pelo catálogo ou aqui no perfil'],
    ['Chame no WhatsApp', WHATS],
    ['Pague como preferir', 'Pix, link de cartão ou cartão na entrega'],
    ['Receba em casa', 'Entrega grátis em Governador Valadares, ou retire com a gente'],
  ];
  return `<div class="tela noite moldura">
    <div style="position:absolute;left:0;right:0;top:${story ? 220 : 90}px;display:flex;flex-direction:column;align-items:center;gap:22px">
      ${logo(story ? 200 : 150)}
      <div class="nome" style="font-size:${story ? 100 : 80}px;margin-top:14px">${rich(o.titulo || 'Como garantir *o seu*')}</div>
    </div>
    <div style="position:absolute;left:120px;right:120px;top:${story ? 760 : 520}px;display:flex;flex-direction:column;gap:${story ? 48 : 34}px">
      ${passos.map(([t, s], i) => `<div style="display:flex;gap:30px;align-items:center">
        <div class="serif dourado" style="font-size:${story ? 96 : 78}px;font-weight:700;width:70px;text-align:center;line-height:1">${i + 1}</div>
        <div><div style="font-size:${story ? 36 : 31}px;font-weight:700;color:#fbf3e2">${rich(t)}</div>
        <div style="font-size:${story ? 28 : 24}px;color:#d9c7a4;margin-top:6px">${rich(s)}</div></div></div>`).join('')}
    </div>
    <div class="rodape" style="top:${story ? 1600 : 1210}px">${rich(o.rodape || 'Entrega grátis em *Governador Valadares*')}</div>
  </div>`;
}

// ---------------------------------------------------------------- frase (texto forte centralizado, com foto opcional)
// o: {kicker, titulo, sub, foto, escuro, faixa, tamTitulo}
export function frase(o, formato = 'feed') {
  const story = formato === 'story';
  const foto = o.foto ? (o.foto.img || o.foto) : null;
  const H = story ? 1920 : 1350;
  const fw = story ? 520 : 400, fh = story ? 640 : 470;
  const yFoto = story ? 1020 : 760;
  return `<div class="tela ${o.escuro ? 'noite' : 'creme'} moldura">
    ${topo({ y: story ? 150 : 62, tam: story ? 132 : 92, kicker: o.kicker ?? 'Árabes originais · Governador Valadares' })}
    <div style="position:absolute;left:90px;right:90px;top:${story ? 400 : 230}px;bottom:${foto ? H - yFoto + 30 : (story ? 300 : 150)}px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center">
      <div class="nome" style="font-size:${o.tamTitulo || (story ? 124 : 100)}px;line-height:1">${rich(o.titulo)}</div>
      ${o.sub ? `<div class="ornamento" style="margin:30px 0 24px;font-size:26px">✦</div>
      <div style="font-size:${story ? 40 : 31}px;line-height:1.45;font-weight:500">${rich(o.sub)}</div>` : ''}
    </div>
    ${foto ? arco(foto, { top: yFoto, w: fw, h: fh }) : ''}
    ${o.faixa ? `<div class="faixa" style="bottom:${story ? 200 : 64}px">${rich(o.faixa)}</div>` : ''}
    ${o.dica ? `<div style="position:absolute;left:0;right:0;bottom:${story ? (foto ? 130 : 300) : 110}px;text-align:center;font-size:22px;letter-spacing:.3em;font-weight:700;color:var(--ouro)">${esc(o.dica)}</div>` : ''}
  </div>`;
}

// ---------------------------------------------------------------- story de interação (enquete, caixinha, contagem)
// o: {titulo, sub, fotos:[{img,nome}], sticker: 'enquete'|'caixinha'|'contagem'}
export function interacao(o) {
  const fotos = o.fotos || [];
  const temFotos = fotos.length > 0;
  return `<div class="tela creme moldura">
    ${topo({ y: 150, tam: 132, kicker: o.kicker ?? 'Árabes originais · Governador Valadares' })}
    <div style="position:absolute;left:80px;right:80px;top:${temFotos ? 370 : 470}px;text-align:center">
      <div class="nome" style="font-size:${o.tamTitulo || (temFotos ? 96 : 120)}px;line-height:1">${rich(o.titulo)}</div>
      ${o.sub ? `<div style="font-size:${temFotos ? 32 : 40}px;margin-top:28px;font-weight:500;line-height:1.4">${rich(o.sub)}</div>` : ''}
    </div>
    ${temFotos ? `<div style="position:absolute;left:0;right:0;top:${o.sub ? 700 : 640}px;display:flex;justify-content:center;gap:${fotos.length > 2 ? 26 : 40}px">
      ${fotos.map((f) => { const fw = fotos.length > 2 ? 290 : fotos.length === 1 ? 560 : 460; const fh = fotos.length > 2 ? 480 : 660; return `<div style="text-align:center;width:${fw}px"><div style="width:${fw}px;height:${fh}px;border-radius:${fw / 2}px ${fw / 2}px 16px 16px;overflow:hidden;outline:2px solid var(--ouro);outline-offset:8px"><img src="${f.img}" style="width:100%;height:100%;object-fit:cover"></div>
        <div class="serif" data-fit="${fw}" style="font-size:${fotos.length > 2 ? 38 : 46}px;font-weight:600;margin-top:24px;color:var(--preto)">${esc(f.nome)}</div>
        ${f.preco && o.precos !== false ? `<div style="font-size:26px;font-weight:700;color:var(--ouro)">${fmt(f.preco)}</div>` : ''}</div>`; }).join('')}
    </div>` : ''}
    ${o.opcoes ? `<div style="position:absolute;left:120px;right:120px;top:${o.topoOpcoes || (temFotos ? 1290 : 860)}px;display:flex;flex-direction:column;gap:22px">
      ${o.opcoes.map((t, i) => `<div style="border:2px solid var(--ouro);border-radius:999px;padding:20px 34px;font-size:36px;font-weight:600;color:var(--marrom);background:rgba(255,255,255,.4);display:flex;gap:22px;align-items:center"><span class="serif dourado" style="font-size:44px;font-weight:700">${'ABCDEF'[i]}</span><span>${rich(t)}</span></div>`).join('')}
    </div>` : ''}
    <div style="position:absolute;left:0;right:0;top:${o.topoDica || (temFotos ? 1500 : 1180)}px;text-align:center;font-size:22px;letter-spacing:.3em;font-weight:700;color:var(--ouro)">${esc(o.dica || '')}</div>
  </div>`;
}

// ================================================================= REELS
// Cada reel é uma lista de cenas {tipo, dur, ...}. As animações usam a Web Animations API
// (data-a = tipo, data-t = início relativo à cena, data-d = duração), e o gerador controla o tempo quadro a quadro.

const cenaHTML = {
  gancho: (c) => `
    ${c.fundo ? `<img src="${c.fundo}" data-a="zoom" style="position:absolute;inset:-40px;width:calc(100% + 80px);height:calc(100% + 80px);object-fit:cover;filter:blur(18px) brightness(.38)">` : ''}
    <div style="position:absolute;left:80px;right:80px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:34px">
      ${c.kicker ? `<div class="kicker" data-a="fade" data-t="0" data-d=".3">${rich(c.kicker)}</div>` : ''}
      <div class="nome" data-a="${c.sem_anim ? 'nada' : 'up'}" data-t="0" data-d=".45" style="font-size:${c.tam || 112}px;line-height:1">${rich(c.texto)}</div>
      ${c.sub ? `<div data-a="up" data-t="${c.t_sub ?? .7}" data-d=".45" style="font-size:44px;font-weight:500;color:#e6d6b8;line-height:1.35">${rich(c.sub)}</div>` : ''}
    </div>`,
  produto: (c) => `
    <img src="${c.p.img}" data-a="kb" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,11,8,.85) 0%,rgba(14,11,8,.6) 16%,rgba(14,11,8,0) 30%,rgba(14,11,8,0) 40%,rgba(14,11,8,.9) 60%,rgba(14,11,8,.97) 72%,rgba(14,11,8,.98) 100%)"></div>
    ${c.topo ? `<div data-a="down" data-t=".05" data-d=".4" style="position:absolute;left:70px;right:70px;top:230px;text-align:center">
       <div class="nome topo-reel" data-fit="880" style="display:inline-block;font-size:${c.tamTopo || 76}px;font-style:italic;font-weight:500;padding:12px 40px 20px;border-radius:999px;background:rgba(14,11,8,.72);border:1.5px solid rgba(232,196,104,.55)">${rich(c.topo)}</div></div>` : ''}
    ${c.rank ? `<div data-a="pop" data-t=".05" data-d=".4" class="serif dourado" style="position:absolute;left:80px;top:210px;font-size:220px;font-weight:700;line-height:1">#${c.rank}</div>` : ''}
    <div style="position:absolute;left:60px;right:60px;top:1250px;text-align:center">
      <div class="label-marca" data-a="up" data-t=".2" data-d=".4" style="color:var(--ouro2)">${esc(c.p.marca)}${c.p.ml ? ' · ' + c.p.ml + 'ml' : ''}</div>
      <div class="nome" data-fit="960" data-a="up" data-t=".3" data-d=".45" style="font-size:118px;margin-top:14px">${esc(c.p.nome)}</div>
      <div class="notas" data-a="up" data-t=".45" data-d=".45" style="margin-top:22px;font-size:34px">${esc(c.legenda ?? c.p.curto)}</div>
      ${c.preco !== false && c.p.preco ? `<div data-a="pop" data-t="${c.t_preco ?? .8}" data-d=".35" style="margin-top:38px"><span class="preco" style="font-size:52px;background:var(--dourado-grad);color:#111;box-shadow:none">${fmt(c.p.preco)}</span></div>` : ''}
    </div>`,
  lista: (c) => {
    const passo = c.passo ?? .32;
    return `<div style="position:absolute;left:0;right:0;top:240px;text-align:center">
      <div class="nome" data-a="up" data-t="0" data-d=".4" style="font-size:84px">${rich(c.titulo)}</div></div>
    <div style="position:absolute;left:96px;right:96px;top:${c.topoLista || 440}px;display:flex;flex-direction:column;gap:${c.gap ?? 20}px">
      ${c.itens.map((p, i) => `<div data-a="left" data-t="${.35 + i * passo}" data-d=".35" style="display:flex;align-items:baseline;gap:14px;font-size:36px;color:#f3e7cf">
        <span class="serif" style="font-weight:600;font-size:50px;color:#fbf3e2;white-space:nowrap">${esc(p.nome)}</span>
        <span style="flex:1;border-bottom:2px dotted rgba(232,196,104,.5);transform:translateY(-8px)"></span>
        <span style="font-weight:700;color:var(--ouro2);white-space:nowrap">${fmt(p.preco)}</span></div>`).join('')}
    </div>`;
  },
  escolha: (c) => `
    <div style="position:absolute;left:0;right:0;top:200px;text-align:center">
      <div class="nome" data-a="up" data-t="0" data-d=".4" style="font-size:96px">${rich(c.titulo)}</div></div>
    <div style="position:absolute;left:70px;right:70px;top:420px;display:grid;grid-template-columns:1fr 1fr;gap:34px">
      ${c.itens.map((p, i) => `<div data-a="pop" data-t="${.25 + i * .18}" data-d=".35" style="position:relative;height:600px;border-radius:230px 230px 14px 14px;overflow:hidden;outline:2px solid var(--ouro2);outline-offset:6px">
        <img src="${p.img}" style="width:100%;height:100%;object-fit:cover">
        <div class="serif" style="position:absolute;left:50%;top:22px;transform:translateX(-50%);width:96px;height:96px;border-radius:50%;background:rgba(10,8,6,.85);border:2px solid var(--ouro2);color:var(--ouro2);font-size:64px;font-weight:700;display:flex;align-items:center;justify-content:center;line-height:1">${i + 1}</div>
        <div style="position:absolute;left:0;right:0;bottom:0;padding:70px 10px 18px;background:linear-gradient(transparent,rgba(10,8,6,.9));text-align:center">
          <div class="serif" data-fit="420" style="font-size:48px;font-weight:600;color:#fbf3e2">${esc(p.nome)}</div>
          ${p.preco ? `<div style="font-size:26px;font-weight:700;color:var(--ouro2)">${fmt(p.preco)}</div>` : ''}</div></div>`).join('')}
    </div>
    ${c.rodape ? `<div data-a="up" data-t="1.2" data-d=".4" style="position:absolute;left:0;right:0;top:1740px;text-align:center;font-size:40px;font-weight:600;color:#f3e7cf">${rich(c.rodape)}</div>` : ''}`,
  duelo: (c) => `
    <div style="position:absolute;left:60px;right:60px;top:${c.topoTitulo || 210}px;text-align:center">
      ${c.kicker ? `<div class="kicker" data-a="fade" data-t="0" data-d=".3" style="margin-bottom:22px">${rich(c.kicker)}</div>` : ''}
      <div class="nome" data-a="up" data-t="0" data-d=".4" style="font-size:${c.tam || 92}px;line-height:1">${rich(c.titulo)}</div></div>
    <div style="position:absolute;left:60px;right:60px;top:600px;display:flex;justify-content:center;gap:60px">
      ${c.itens.map((p, i) => `<div data-a="${i ? 'right' : 'left'}" data-t="${.25 + i * .2}" data-d=".4" style="width:440px;text-align:center">
        <div style="height:820px;border-radius:220px 220px 14px 14px;overflow:hidden;outline:2px solid var(--ouro2);outline-offset:7px"><img src="${p.img}" style="width:100%;height:100%;object-fit:cover"></div>
        <div class="serif" data-fit="440" style="font-size:62px;font-weight:600;color:#fbf3e2;margin-top:34px;line-height:1">${esc(p.nome)}</div>
        ${c.rotulos ? `<div style="font-size:30px;letter-spacing:.16em;text-transform:uppercase;font-weight:600;color:var(--ouro2);margin-top:14px">${rich(c.rotulos[i])}</div>` : ''}
        ${c.precos && p.preco ? `<div style="margin-top:20px"><span class="preco" style="font-size:36px;padding:10px 28px 12px">${fmt(p.preco)}</span></div>` : ''}
      </div>`).join('')}
    </div>
    <div data-a="pop" data-t=".7" data-d=".35" class="serif" style="position:absolute;left:50%;top:930px;margin-left:-80px;width:160px;height:160px;border-radius:50%;background:var(--escuro);border:3px solid var(--ouro2);color:var(--ouro2);font-size:${(c.sinal || 'VS').length > 1 ? 66 : 96}px;font-weight:700;display:flex;align-items:center;justify-content:center;line-height:1">${esc(c.sinal || 'VS')}</div>
    ${c.rodape ? `<div data-a="up" data-t="1.1" data-d=".4" style="position:absolute;left:60px;right:60px;top:1700px;text-align:center;font-size:44px;font-weight:600;color:#f3e7cf;line-height:1.3">${rich(c.rodape)}</div>` : ''}`,
  detalhe: (c) => `
    <img src="${c.p.img}" data-a="zd" data-de="${c.de ?? 1.25}" data-ate="${c.ate ?? 1.6}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform-origin:${c.origem || '50% 40%'}">
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,11,8,.8) 0%,rgba(14,11,8,.5) 15%,rgba(14,11,8,0) 28%,rgba(14,11,8,0) 62%,rgba(14,11,8,.85) 82%,rgba(14,11,8,.95) 100%)"></div>
    ${c.topo ? `<div data-a="down" data-t=".05" data-d=".4" style="position:absolute;left:70px;right:70px;top:230px;text-align:center">
       <div class="nome topo-reel" data-fit="880" style="display:inline-block;font-size:${c.tamTopo || 76}px;font-style:italic;font-weight:500;padding:12px 40px 20px;border-radius:999px;background:rgba(14,11,8,.72);border:1.5px solid rgba(232,196,104,.55)">${rich(c.topo)}</div></div>` : ''}
    <div style="position:absolute;left:70px;right:70px;top:1560px;text-align:center">
      <div class="label-marca" data-a="up" data-t=".2" data-d=".4" style="color:var(--ouro2)">${rich(c.kicker || (c.p.marca + ' · ' + c.p.nome))}</div>
      <div class="nome" data-a="up" data-t=".35" data-d=".45" style="font-size:${c.tam || 80}px;margin-top:18px;line-height:1">${rich(c.texto || '')}</div>
    </div>`,
  pontos: (c) => `
    ${c.fundo ? `<img src="${c.fundo}" data-a="zoom" style="position:absolute;inset:-40px;width:calc(100% + 80px);height:calc(100% + 80px);object-fit:cover;filter:blur(14px) brightness(.32)">` : ''}
    <div style="position:absolute;left:90px;right:90px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:44px">
      <div class="nome" data-a="up" data-t="0" data-d=".4" style="font-size:90px;text-align:left">${rich(c.titulo)}</div>
      ${c.itens.map((t, i) => `<div data-a="left" data-t="${.5 + i * .45}" data-d=".4" style="display:flex;gap:26px;align-items:center;font-size:46px;font-weight:600;color:#fbf3e2">
        <span class="dourado" style="font-size:54px">✦</span><span>${rich(t)}</span></div>`).join('')}
    </div>`,
  final: (c) => `
    <div style="position:absolute;left:0;right:0;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:30px;padding:0 80px">
      <div data-a="pop" data-t="0" data-d=".5">${logo(260)}</div>
      <div class="nome" data-a="up" data-t=".35" data-d=".45" style="font-size:${c.tam || 96}px;line-height:1">${rich(c.texto || 'Chama no *WhatsApp*')}</div>
      <div data-a="up" data-t=".6" data-d=".45" style="font-size:52px;font-weight:700;color:var(--ouro2);letter-spacing:.03em">${WHATS}</div>
      <div data-a="up" data-t=".85" data-d=".45" style="font-size:30px;letter-spacing:.14em;text-transform:uppercase;font-weight:600;color:#e6d6b8;line-height:1.7">${rich(c.sub || 'Entrega grátis em GV|Pix ou cartão')}</div>
    </div>`,
};

export function reel(cenas) {
  let t = 0;
  const partes = cenas.map((c, i) => {
    const html = `<div class="tela noite cena" data-ini="${t}" data-dur="${c.dur}" data-primeira="${i === 0 ? 1 : 0}" data-ultima="${i === cenas.length - 1 ? 1 : 0}">${cenaHTML[c.tipo](c)}</div>`;
    t += c.dur;
    return html;
  });
  return { html: partes.join('\n'), duracao: t };
}

// runtime de animação injetado na página do reel
export const RUNTIME = `
const K = {
  fade: [{opacity:0},{opacity:1}],
  up: [{opacity:0,transform:'translateY(70px)'},{opacity:1,transform:'none'}],
  down: [{opacity:0,transform:'translateY(-50px)'},{opacity:1,transform:'none'}],
  left: [{opacity:0,transform:'translateX(-80px)'},{opacity:1,transform:'none'}],
  right: [{opacity:0,transform:'translateX(80px)'},{opacity:1,transform:'none'}],
  pop: [{opacity:0,transform:'scale(.7)'},{opacity:1,transform:'scale(1)'}],
  nada: [{opacity:1},{opacity:1}],
};
window.__montar = () => {
  const ease = 'cubic-bezier(.2,.8,.2,1)';
  document.querySelectorAll('.cena').forEach(c => {
    const ini = +c.dataset.ini, dur = +c.dataset.dur, f = .25;
    const kf = [{opacity: c.dataset.primeira==='1' ? 1 : 0, offset:0},{opacity:1, offset:Math.min(f/dur,.2)},
                {opacity:1, offset: c.dataset.ultima==='1' ? .999 : 1-Math.min(f/dur,.2)},{opacity: c.dataset.ultima==='1' ? 1 : 0, offset:1}];
    c.animate(kf, {duration: dur*1000, delay: ini*1000, fill:'both'});
    c.querySelectorAll('[data-a]').forEach(el => {
      const a = el.dataset.a;
      if (a === 'zoom') return el.animate([{transform:'scale(1)'},{transform:'scale(1.12)'}], {duration: dur*1000, delay: ini*1000, fill:'both'});
      if (a === 'zd') return el.animate([{transform:'scale('+el.dataset.de+')'},{transform:'scale('+el.dataset.ate+')'}], {duration: dur*1000, delay: ini*1000, fill:'both'});
      if (a === 'kb') return el.animate([{transform:'scale(1.04) translateY(0)'},{transform:'scale(1.16) translateY(-30px)'}], {duration: dur*1000, delay: ini*1000, fill:'both'});
      el.animate(K[a], {duration: (+el.dataset.d||.4)*1000, delay: (ini + (+el.dataset.t||0))*1000, fill:'both', easing: ease});
    });
  });
  document.getAnimations().forEach(a => a.pause());
};
window.__ir = (s) => document.getAnimations().forEach(a => { a.currentTime = s*1000; });
`;
