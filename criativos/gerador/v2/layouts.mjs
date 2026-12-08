// Layouts do gerador v2: cada função devolve o HTML de uma peça.
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const CRIATIVOS = path.resolve(AQUI, '..', '..');
const SITE = path.resolve(CRIATIVOS, '..');
export const url = (rel) => {
  if (rel.startsWith('produto:')) return pathToFileURL(path.join(SITE, 'frontend', 'public', 'produtos', rel.slice(8) + '.jpg')).href;
  return pathToFileURL(path.join(CRIATIVOS, 'fotos', rel)).href;
};
const LOGO = pathToFileURL(path.join(CRIATIVOS, 'gerador', 'logo.png')).href;
const ZAP = '(33) 99805-6536';
const esc = (s) => String(s);

// ícones finos (traço dourado)
const ICONE = {
  gota: '<svg viewBox="0 0 40 40"><path d="M20 5c6 9 11 14 11 20a11 11 0 0 1-22 0c0-6 5-11 11-20z"/></svg>',
  relogio: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="14"/><path d="M20 11v10l7 4"/></svg>',
  lua: '<svg viewBox="0 0 40 40"><path d="M27 29A13 13 0 0 1 18 6a14 14 0 1 0 15 19 13 13 0 0 1-6 4z"/></svg>',
  estrela: '<svg viewBox="0 0 40 40"><path d="M20 5l4.5 9.5L35 16l-7.5 7.2L29.3 34 20 29l-9.3 5 1.8-10.8L5 16l10.5-1.5z"/></svg>',
  presente: '<svg viewBox="0 0 40 40"><rect x="6" y="15" width="28" height="20"/><path d="M4 10h32v5H4zM20 10v25M20 10c-3-6-10-6-9-1 1 3 9 1 9 1zm0 0c3-6 10-6 9-1-1 3-9 1-9 1z"/></svg>',
  selo: '<svg viewBox="0 0 40 40"><circle cx="20" cy="17" r="11"/><path d="M14 26l-3 10 9-4 9 4-3-10M15 17l4 4 7-7"/></svg>',
  caminhao: '<svg viewBox="0 0 40 40"><path d="M3 11h21v16H3zM24 17h8l5 5v5H24z"/><circle cx="10" cy="29" r="3"/><circle cx="30" cy="29" r="3"/></svg>',
};

// ------------------------------------------------------------ reel
// peca.cenas: [{ img, dur, zoom:[de,ate], foco, veu, textos:[{ html, em, pos, classe }] } | { marca:true, ... }]
export function reel(peca) {
  let t0 = 0;
  const tempos = [];
  const cenas = peca.cenas.map((c, i) => {
    tempos.push({ de: t0, ate: t0 + c.dur, zoom: c.zoom || [1.02, 1.1], textos: (c.textos || []).map((x) => x.em ?? 0) });
    t0 += c.dur;
    if (c.marca) {
      return `<div class="cena creme-bg marca" id="c${i}">
        <img class="logo" src="${LOGO}">
        <h2>${c.titulo}</h2>
        <p>${c.texto}</p>
        <div class="zap">WhatsApp ${ZAP}</div>
      </div>`;
    }
    return `<div class="cena" id="c${i}">
      <img class="foto" src="${url(c.img)}" style="object-position:${c.foco || '50% 50%'}">
      ${c.veu === false ? '' : '<div class="veu"></div>'}
      ${(c.textos || []).map((x, j) => `<div class="txt ${x.pos || 'topo'} ${x.classe ?? 'caixa'}" id="c${i}t${j}">${x.html}</div>`).join('')}
    </div>`;
  });
  const script = `
    const T = ${JSON.stringify(tempos)};
    window.__ir = (t) => {
      T.forEach((c, i) => {
        const el = document.getElementById('c' + i);
        const on = t >= c.de && (t < c.ate || i === T.length - 1);
        el.style.opacity = on ? 1 : 0;
        if (!on) return;
        const p = Math.min(1, (t - c.de) / (c.ate - c.de));
        const f = el.querySelector('.foto');
        if (f) f.style.transform = 'scale(' + (c.zoom[0] + (c.zoom[1] - c.zoom[0]) * p) + ')';
        if (!f) { el.style.transform = 'scale(' + (0.96 + 0.04 * Math.min(1, (t - c.de) / 0.35)) + ')'; }
        c.textos.forEach((em, j) => {
          const x = document.getElementById('c' + i + 't' + j);
          const q = Math.max(0, Math.min(1, (t - c.de - em) / 0.18));
          const e = 1 - Math.pow(1 - q, 3);
          x.style.opacity = e;
          const base = x.classList.contains('meio') ? 'translateY(-50%) ' : '';
          x.style.transform = base + 'scale(' + (0.86 + 0.14 * e) + ')';
        });
      });
    };
    window.__ir(0);`;
  return { html: cenas.join(''), script, duracao: t0 };
}

// ------------------------------------------------------------ feed editorial (sem preço)
export function editorial(p) {
  return `<div class="cheia">
    <img class="foto" src="${url(p.img)}" style="object-position:${p.foco || '50% 100%'}">
    ${p.veu ? `<div class="cheia" style="background:linear-gradient(180deg,rgba(244,236,223,.92) 0%,rgba(244,236,223,.75) ${p.veu}%,rgba(244,236,223,0) ${p.veu + 14}%)"></div>` : ''}
    <div class="ed-topo">
      <img class="logo" src="${LOGO}">
      ${p.kicker ? `<div class="kicker">${p.kicker}</div>` : ''}
      <h1 style="font-size:${p.tamTitulo || 130}px">${p.titulo}</h1>
      <div class="fio"></div>
      <div class="sub"${p.subPilula ? ' style="background:rgba(244,236,223,.9);padding:10px 26px 10px 34px;border-radius:40px"' : ''}>${p.sub}</div>
    </div>
    ${p.atributos ? `<div class="atributos">${p.atributos.map(([ic, t]) => `<div>${ICONE[ic]}${t}</div>`).join('')}</div>` : ''}
  </div>`;
}

// ------------------------------------------------------------ carrossel
export function capa(s) {
  return `<div class="cheia">
    <img class="foto" src="${url(s.img)}" style="object-position:${s.foco || '50% 50%'}">
    <div class="cheia" style="background:linear-gradient(180deg,rgba(0,0,0,.05) 30%,rgba(0,0,0,.6) 100%)"></div>
    <div class="assin"><img src="${LOGO}">LEGARE ESSENCE</div>
    <div class="abs" style="left:70px;right:70px;bottom:120px;color:#fff;">
      <div class="kicker" style="color:var(--ouro2)">${s.kicker}</div>
      <div class="serif" style="font-size:104px;font-weight:700;line-height:.98;margin-top:16px;text-shadow:0 4px 20px rgba(0,0,0,.5)">${s.titulo}</div>
      <div style="font-size:32px;font-weight:500;margin-top:22px;line-height:1.45">${s.sub}</div>
    </div>
    <div class="seta">ARRASTA ›</div>
  </div>`;
}
export function dica(s) {
  return `<div class="cheia">
    <img class="foto" src="${url(s.img)}" style="height:${s.altFoto || 62}%;object-position:${s.foco || '50% 50%'}">
    <div class="painel">
      <div class="n">${s.n}</div>
      <h3>${s.titulo}</h3>
      <p>${s.texto}</p>
    </div>
  </div>`;
}
export function cta(s) {
  return `<div class="cheia creme-bg marca" style="gap:30px">
    <img class="logo" src="${LOGO}" style="width:200px;height:200px">
    <h2 style="font-size:78px">${s.titulo}</h2>
    <div class="fio"></div>
    <p style="font-size:32px">${s.texto}</p>
    <div class="zap" style="font-size:34px">WhatsApp ${ZAP}</div>
    <p style="font-size:26px;color:var(--ouro);font-weight:600;letter-spacing:.06em">${s.rodape ?? 'Salve este post para conferir na hora da compra'}</p>
  </div>`;
}

// ------------------------------------------------------------ story com preço
export function storyPreco(p) {
  const [r, c] = p.preco.toFixed(2).split('.');
  return `<div class="cheia creme-bg st">
    <img class="logo" src="${LOGO}">
    <div class="cartao">
      <img class="foto" src="${url(p.img)}" style="object-position:${p.foco || '50% 60%'}">
      ${p.selo ? `<div class="selo">${p.selo}</div>` : ''}
    </div>
    <h2>${p.nome}</h2>
    <div class="marca-p">${p.marca}</div>
    <div class="preco"><small>R$</small>${r},${c}</div>
    <div class="cond">${p.cond || 'Original · lacrado · pronta entrega'}</div>
    <div class="zap">Chama no WhatsApp ${ZAP}</div>
    <div class="gv">Entrega grátis ou retirada em Governador Valadares</div>
  </div>`;
}
