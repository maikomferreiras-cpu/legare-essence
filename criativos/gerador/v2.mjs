// Gerador v2 dos criativos da Legare Essence (dez/2026).
// Peças em ./v2/pecas.mjs. Fotos em ../fotos/ (geradas no Google Flow a partir das fotos do catálogo).
// Uso:  node v2.mjs                -> gera tudo
//       node v2.mjs reel-a feed-b  -> só as peças cujo id contém um desses textos
//       node v2.mjs --previa       -> reels: só um quadro por cena em .tmp/previa
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { PECAS } from './v2/pecas.mjs';
import * as L from './v2/layouts.mjs';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const CRIATIVOS = path.resolve(AQUI, '..');
const TMP = path.join(AQUI, '.tmp');
fs.mkdirSync(TMP, { recursive: true });
const args = process.argv.slice(2);
const previa = args.includes('--previa');
const FPS = 30;
const filtros = args.filter((a) => !a.startsWith('--'));

const PASTA = { feed: 'feed', story: 'stories', carrossel: 'carrosseis', reel: 'reels' };
const TAM = { feed: [1080, 1350], carrossel: [1080, 1350], story: [1080, 1920], reel: [1080, 1920] };

function pagina(corpo, [w, h], script = '') {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
  <link rel="stylesheet" href="${pathToFileURL(path.join(AQUI, 'v2', 'v2.css')).href}">
  <style>:root{--w:${w}px;--h:${h}px}</style></head>
  <body>${corpo}<script>${script}</script></body></html>`;
}

let nav;
async function abrir(html, tam) {
  const arq = path.join(AQUI, 'v2', `.p${Math.random().toString(36).slice(2)}.html`);
  fs.writeFileSync(arq, html);
  const page = await nav.newPage({ viewport: { width: tam[0], height: tam[1] }, deviceScaleFactor: 1 });
  try { await page.goto(pathToFileURL(arq).href, { waitUntil: 'networkidle', timeout: 90000 }); } catch { await page.goto(pathToFileURL(arq).href, { waitUntil: 'load', timeout: 90000 }); await page.waitForTimeout(1500); }
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
  });
  return { page, fim: async () => { await page.close(); fs.rmSync(arq, { force: true }); } };
}

async function still(corpo, tam, saida) {
  const { page, fim } = await abrir(pagina(corpo, tam), tam);
  fs.mkdirSync(path.dirname(saida), { recursive: true });
  await page.screenshot({ path: saida, type: 'jpeg', quality: 92 });
  await fim();
  console.log('  ✓', path.relative(CRIATIVOS, saida));
}

async function reel(peca) {
  const tam = TAM.reel;
  const { html, script, duracao } = L.reel(peca);
  const { page, fim } = await abrir(pagina(html, tam, script), tam);
  const dir = path.join(CRIATIVOS, 'reels');
  fs.mkdirSync(dir, { recursive: true });
  if (previa) {
    const dirP = path.join(TMP, 'previa');
    fs.mkdirSync(dirP, { recursive: true });
    let t0 = 0;
    for (const [i, c] of peca.cenas.entries()) {
      await page.evaluate(`window.__ir(${t0 + c.dur * 0.8})`);
      await page.screenshot({ path: path.join(dirP, `${peca.id}-${i + 1}.jpg`), type: 'jpeg', quality: 80 });
      t0 += c.dur;
    }
    await fim();
    console.log(`  ✓ prévia ${peca.id} (${duracao.toFixed(1)}s)`);
    return;
  }
  const pq = path.join(TMP, peca.id);
  fs.rmSync(pq, { recursive: true, force: true });
  fs.mkdirSync(pq, { recursive: true });
  const n = Math.round(duracao * FPS);
  for (let i = 0; i < n; i++) {
    await page.evaluate(`window.__ir(${i / FPS})`);
    await page.screenshot({ path: path.join(pq, `q${String(i).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92 });
  }
  await page.evaluate(`window.__ir(${peca.capa ?? 1.2})`);
  await page.screenshot({ path: path.join(dir, `${peca.id}-capa.jpg`), type: 'jpeg', quality: 90 });
  await fim();
  const saida = path.join(dir, `${peca.id}.mp4`);
  const tr = peca.trilha;
  const a = ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(pq, 'q%04d.jpg')];
  if (tr) a.push('-ss', String(tr.inicio || 0), '-t', String(duracao), '-i', path.join(AQUI, 'trilhas', tr.arquivo));
  a.push('-c:v', 'libx264', '-preset', 'slow', '-crf', '22', '-pix_fmt', 'yuv420p');
  if (tr) a.push('-af', `volume=${tr.volume ?? 0.9},afade=t=in:d=0.2,afade=t=out:st=${(duracao - 1.2).toFixed(2)}:d=1.2`,
    '-c:a', 'aac', '-b:a', '192k', '-shortest');
  a.push('-movflags', '+faststart', saida);
  execFileSync('ffmpeg', a);
  fs.rmSync(pq, { recursive: true, force: true });
  console.log(`  ✓ reels/${peca.id}.mp4 (${duracao.toFixed(1)}s, ${(fs.statSync(saida).size / 1e6).toFixed(1)} MB)`);
}

const exe = path.join(os.homedir(), 'AppData', 'Local', 'ms-playwright', 'chromium-1254', 'chrome-win64', 'chrome.exe');
nav = await chromium.launch(fs.existsSync(exe) ? { executablePath: exe } : {});
try {
  for (const p of PECAS) {
    if (filtros.length && !filtros.some((f) => p.id.includes(f))) continue;
    console.log(p.id);
    if (p.tipo === 'reel') await reel(p);
    else if (p.tipo === 'carrossel') {
      for (const [i, s] of p.slides.entries())
        await still(L[s.layout](s, p), TAM.carrossel, path.join(CRIATIVOS, 'carrosseis', p.id, `${String(i + 1).padStart(2, '0')}.jpg`));
    } else await still(L[p.layout](p), TAM[p.tipo], path.join(CRIATIVOS, PASTA[p.tipo], `${p.id}.jpg`));
  }
} finally {
  await nav.close();
}
