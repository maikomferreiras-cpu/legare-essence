// Gera os criativos da Legare Essence a partir de criativos/pecas.json e dos dados do catálogo.
// Uso:  node gerar.mjs                 -> gera tudo
//       node gerar.mjs reel-03 feed-01 -> só as peças cujo id contém um desses textos
//       node gerar.mjs --sem-video     -> pula os reels (rápido)
//       node gerar.mjs --fps 30        -> quadros por segundo dos reels (padrão 24)
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as T from './templates.mjs';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const CRIATIVOS = path.resolve(AQUI, '..');
const SITE = path.resolve(CRIATIVOS, '..');
const PUBLIC = path.join(SITE, 'frontend', 'public');
const TMP = path.join(AQUI, '.tmp');
fs.mkdirSync(TMP, { recursive: true });

const args = process.argv.slice(2);
const semVideo = args.includes('--sem-video');
const previa = args.includes('--previa'); // reels: só um quadro por cena em .tmp/previa (para revisar sem gerar o vídeo)
const fps = args.includes('--fps') ? +args[args.indexOf('--fps') + 1] : 24;
const filtros = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--fps');

// ------------------------------------------------------------ dados
const ler = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const pesquisa = ler(path.join(SITE, 'catalogo', 'pesquisa-perfumes.json'));
const estoque = ler(path.join(SITE, 'catalogo', 'estoque.json'));
const minisRaw = ler(path.join(SITE, 'catalogo', 'miniaturas.json'));
const textos = ler(path.join(AQUI, 'textos-produtos.json'));
const urlImg = (rel) => pathToFileURL(path.join(PUBLIC, rel.replace(/^\//, ''))).href;

const PRODUTOS = {};
for (const p of pesquisa) {
  const e = estoque[p.id];
  if (!e || e.estoque === 0) continue; // fora do estoque
  const tx = textos[p.id] || {};
  const notas = [...(p.notas?.topo || []), ...(p.notas?.coracao || []), ...(p.notas?.fundo || [])];
  PRODUTOS[p.id] = {
    id: p.id, nome: e.nome || p.nome, marca: e.marca || p.marca, genero: p.genero, ml: 100,
    preco: e.preco, estoque: e.estoque, img: urlImg(e.imagem),
    curto: tx.curto || [notas[0], notas[Math.floor(notas.length / 2)], notas[notas.length - 1]].filter(Boolean).join(' · '),
    gancho: tx.gancho || 'Perfume árabe original', perfil: tx.perfil || '', lembra: p.lembra,
  };
}
const MINIS = {};
for (const m of minisRaw) {
  const slug = path.basename(m.imagem, '.jpg');
  MINIS[slug] = {
    id: 'mini:' + slug, nome: m.nome, marca: m.colecao === 'arabe' ? 'Inspirada no árabe' : 'Inspirada em', genero: m.genero,
    ml: 25, preco: m.preco || 79.9, img: urlImg(m.imagem), colecao: m.colecao,
    linha: m.colecao === 'arabe' ? 'versão árabe · 25ml' : 'inspirada em', curto: 'miniatura 25ml · cabe na bolsa',
  };
}
const GRUPOS = {
  '@100ml': () => Object.values(PRODUTOS),
  '@femininos': () => Object.values(PRODUTOS).filter((p) => p.genero !== 'masculino'),
  '@masculinos': () => Object.values(PRODUTOS).filter((p) => p.genero === 'masculino'),
  '@minis-arabes': () => Object.values(MINIS).filter((m) => m.colecao === 'arabe'),
  '@minis-inspiradas': () => Object.values(MINIS).filter((m) => m.colecao !== 'arabe'),
};

function item(ref) {
  if (typeof ref !== 'string') return ref;
  if (ref.startsWith('mini:')) {
    const m = MINIS[ref.slice(5)];
    if (!m) throw new Error('Miniatura não encontrada: ' + ref);
    return m;
  }
  const p = PRODUTOS[ref];
  if (!p) throw new Error('Produto não encontrado (ou sem estoque): ' + ref);
  return p;
}
function lista(ref) {
  if (typeof ref === 'string' && /^@.+\[\d*:\d*\]$/.test(ref)) {
    const [, g, a, b] = ref.match(/^(@[^[]+)\[(\d*):(\d*)\]$/);
    return GRUPOS[g]().slice(a ? +a : 0, b ? +b : undefined);
  }
  if (typeof ref === 'string' && ref.startsWith('@')) return GRUPOS[ref]();
  return ref.flatMap((r) => (typeof r === 'string' && r.startsWith('@') ? lista(r) : [item(r)]));
}
// troca referências por objetos: p e fundo (um item), itens e fotos (listas)
function resolver(d) {
  const o = { ...d };
  if (o.p) o.p = item(o.p);
  if (typeof o.foto === 'string') o.foto = item(o.foto).img;
  if (typeof o.fundo === 'string' && !o.fundo.startsWith('file:')) o.fundo = item(o.fundo).img;
  for (const k of ['itens', 'fotos']) {
    if (o[k] !== undefined && (typeof o[k] === 'string' || (Array.isArray(o[k]) && o[k].some((x) => typeof x === 'string' && (PRODUTOS[x] || x.startsWith('mini:') || x.startsWith('@'))))))
      o[k] = lista(o[k]);
  }
  return o;
}

// ------------------------------------------------------------ páginas
function pagina(corpo, [w, h], extra = '') {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
  <link rel="stylesheet" href="${pathToFileURL(path.join(AQUI, 'tema.css')).href}">
  <style>:root{--w:${w}px;--h:${h}px}</style></head>
  <body>${corpo}<script>${extra}</script></body></html>`;
}
const AJUSTE = `async () => {
  await document.fonts.ready;
  await Promise.all([...document.images].map(i => i.decode().catch(() => {})));
  document.querySelectorAll('[data-fit]').forEach(el => {
    const max = +el.dataset.fit; let fs = parseFloat(getComputedStyle(el).fontSize);
    el.style.whiteSpace = 'nowrap';
    const larg = () => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect().width; };
    while (larg() > max && fs > 12) { fs -= 2; el.style.fontSize = fs + 'px'; }
  });
}`;

let navegador;
async function abrir(html, tam) {
  const arq = path.join(TMP, `p${Math.random().toString(36).slice(2)}.html`);
  fs.writeFileSync(arq, html);
  const page = await navegador.newPage({ viewport: { width: tam[0], height: tam[1] }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(arq).href, { waitUntil: 'networkidle' });
  await page.evaluate(`(${AJUSTE})()`);
  return { page, fim: async () => { await page.close(); fs.rmSync(arq, { force: true }); } };
}
async function foto(corpo, formato, saida) {
  const tam = T.TAMANHOS[formato];
  const { page, fim } = await abrir(pagina(corpo, tam), tam);
  fs.mkdirSync(path.dirname(saida), { recursive: true });
  await page.screenshot({ path: saida, type: 'jpeg', quality: 90 });
  await fim();
  console.log('  ✓', path.relative(CRIATIVOS, saida));
}

const PASTA = { feed: 'feed', story: 'stories', carrossel: 'carrosseis', reel: 'reels' };
const formatoTemplate = (f) => (f === 'story' ? 'story' : 'feed');

function renderEstatico(template, dados, formato) {
  const d = resolver(dados || {});
  const fmtT = formatoTemplate(formato);
  switch (template) {
    case 'produto': return T.produto(d.p, d, fmtT);
    case 'anuncio': return T.anuncio(d, fmtT);
    case 'grade': return T.grade(d, fmtT);
    case 'cardapio': return T.cardapio(d, fmtT);
    case 'como-comprar': return T.comoComprar(d, fmtT);
    case 'interacao': return T.interacao(d);
    case 'frase': return T.frase(d, fmtT);
    default: throw new Error('Template desconhecido: ' + template);
  }
}

// ------------------------------------------------------------ áudio dos reels
// Narração: voz neural pt-BR (edge-tts). Trilha: MP3 de gerador/trilhas (Pixabay, licença livre).
const VOZ = 'pt-BR-FranciscaNeural';
const RITMO = '+15%';
const duracaoAudio = (f) => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim();
function narrar(texto) {
  const dir = path.join(TMP, 'voz');
  fs.mkdirSync(dir, { recursive: true });
  const chave = Buffer.from(`${VOZ}|${RITMO}|${texto}`).toString('base64url').slice(-60);
  const arq = path.join(dir, `${chave}.mp3`);
  if (!fs.existsSync(arq)) execFileSync('python', [path.join(AQUI, 'narrar.py'), arq, VOZ, RITMO], { input: Buffer.from(texto, 'utf8') });
  return { arq, dur: duracaoAudio(arq) };
}
// estica cada cena para caber a fala e devolve a lista de falas com o início de cada uma
function encaixarFalas(cenas) {
  const falas = [];
  let t = 0;
  for (const [i, c] of cenas.entries()) {
    if (c.fala) {
      const f = narrar(c.fala);
      const ini = c.t_fala ?? (i === 0 ? 0.05 : 0.15);
      c.dur = Math.max(c.dur, ini + f.dur + 0.3);
      falas.push({ ...f, em: t + ini });
    }
    t += c.dur;
  }
  return { falas, total: t };
}
function mixarAudio(peca, falas, total, saida) {
  const args = ['-y', '-loglevel', 'error'];
  const tr = peca.trilha;
  if (tr) args.push('-ss', String(tr.inicio || 0), '-t', String(total + 0.5), '-i', path.join(AQUI, 'trilhas', tr.arquivo));
  for (const f of falas) args.push('-i', f.arq);
  const base = tr ? 1 : 0;
  const partes = falas.map((f, i) => `[${base + i}:a]adelay=${Math.round(f.em * 1000)}|${Math.round(f.em * 1000)}[v${i}]`);
  const vozes = falas.map((_, i) => `[v${i}]`).join('');
  partes.push(`${vozes}amix=inputs=${falas.length}:normalize=0,volume=1.15,asplit=2[voz][chave]`);
  if (tr) {
    partes.push(`[0:a]volume=${tr.volume ?? 0.5},afade=t=in:d=0.3,afade=t=out:st=${(total - 1.6).toFixed(2)}:d=1.6[mus]`);
    partes.push(`[mus][chave]sidechaincompress=threshold=0.03:ratio=7:attack=15:release=350[duck]`);
    partes.push(`[duck][voz]amix=inputs=2:normalize=0,alimiter=limit=0.95,atrim=0:${total.toFixed(2)}[a]`);
  } else partes.push(`[voz]anull[a]`);
  args.push('-filter_complex', partes.join(';'), '-map', '[a]', '-c:a', 'aac', '-b:a', '160k', '-ar', '44100', saida);
  execFileSync('ffmpeg', args);
}

async function gerarReel(peca) {
  const cenas = peca.cenas.map((c) => resolver(c));
  const { falas } = encaixarFalas(cenas);
  const { html, duracao } = T.reel(cenas);
  const tam = T.TAMANHOS.reel;
  const { page, fim } = await abrir(pagina(html, tam, T.RUNTIME), tam);
  await page.evaluate('window.__montar()');
  if (previa) {
    const dirP = path.join(TMP, 'previa');
    fs.mkdirSync(dirP, { recursive: true });
    let t0 = 0;
    for (const [i, c] of cenas.entries()) {
      await page.evaluate(`window.__ir(${t0 + c.dur * 0.7})`);
      await page.screenshot({ path: path.join(dirP, `${peca.id}-${i + 1}.jpg`), type: 'jpeg', quality: 80 });
      t0 += c.dur;
    }
    await fim();
    console.log(`  ✓ prévia em .tmp/previa (${cenas.length} cenas, ${duracao.toFixed(1)}s)`);
    return;
  }
  const pastaQ = path.join(TMP, peca.id);
  fs.rmSync(pastaQ, { recursive: true, force: true });
  fs.mkdirSync(pastaQ, { recursive: true });
  const n = Math.round(duracao * fps);
  for (let i = 0; i < n; i++) {
    await page.evaluate(`window.__ir(${i / fps})`);
    await page.screenshot({ path: path.join(pastaQ, `q${String(i).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92 });
  }
  const dir = path.join(CRIATIVOS, 'reels');
  fs.mkdirSync(dir, { recursive: true });
  await page.evaluate(`window.__ir(${peca.capa ?? 1.0})`);
  await page.screenshot({ path: path.join(dir, `${peca.id}-capa.jpg`), type: 'jpeg', quality: 90 });
  await fim();
  const saida = path.join(dir, `${peca.id}.mp4`);
  const mudo = path.join(TMP, `${peca.id}-mudo.mp4`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(fps), '-i', path.join(pastaQ, 'q%04d.jpg'),
    '-c:v', 'libx264', '-preset', 'slow', '-crf', String(peca.crf ?? 25), '-pix_fmt', 'yuv420p', mudo]);
  if (falas.length || peca.trilha) {
    const audio = path.join(TMP, `${peca.id}.m4a`);
    mixarAudio(peca, falas, duracao, audio);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', mudo, '-i', audio, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', saida]);
    fs.rmSync(audio, { force: true });
  } else fs.copyFileSync(mudo, saida);
  fs.rmSync(mudo, { force: true });
  fs.rmSync(pastaQ, { recursive: true, force: true });
  console.log(`  ✓ reels/${peca.id}.mp4 (${duracao.toFixed(1)}s, ${falas.length} falas, ${(fs.statSync(saida).size / 1e6).toFixed(1)} MB)`);
}

// ------------------------------------------------------------ peças
const slug = (id) => id.replace(/-(lattafa(-pride)?|armaf|afnan|maison-alhambra|al-wataniah)$/, '');
function expandir(pecas) {
  const out = [];
  for (const p of pecas) {
    if (p.serie) {
      for (const prod of lista(p.itens)) {
        out.push({ id: `${p.serie}-${slug(prod.id)}`, formato: p.formato, template: p.template, dados: { ...p.dados, p: prod.id } });
      }
    } else out.push(p);
  }
  return out;
}

const pecas = expandir(ler(path.join(CRIATIVOS, 'pecas.json')).pecas)
  .filter((p) => !filtros.length || filtros.some((f) => p.id.includes(f)))
  .filter((p) => !(semVideo && p.formato === 'reel'));

const exe = path.join(os.homedir(), 'AppData', 'Local', 'ms-playwright', 'chromium-1254', 'chrome-win64', 'chrome.exe');
navegador = await chromium.launch(fs.existsSync(exe) ? { executablePath: exe } : {});
const inicio = Date.now();
for (const p of pecas) {
  console.log('•', p.id);
  try {
    if (p.formato === 'reel') await gerarReel(p);
    else if (p.formato === 'carrossel') {
      for (const [i, s] of p.slides.entries()) {
        const dados = { ...s.dados, pagina: s.dados?.pagina ?? (i > 0 ? `${i + 1}/${p.slides.length}` : undefined) };
        await foto(renderEstatico(s.template, dados, 'carrossel'), 'carrossel', path.join(CRIATIVOS, 'carrosseis', p.id, `${String(i + 1).padStart(2, '0')}.jpg`));
      }
    } else await foto(renderEstatico(p.template, p.dados, p.formato), p.formato, path.join(CRIATIVOS, PASTA[p.formato], `${p.id}.jpg`));
  } catch (e) { console.error('  ✗', e.message); process.exitCode = 1; }
}
await navegador.close();
console.log(`Pronto: ${pecas.length} peças em ${((Date.now() - inicio) / 1000).toFixed(0)}s`);
