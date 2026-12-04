// Gera criativos/calendario.md a partir de criativos/calendario.json e confere se cada arquivo existe.
// Uso: node calendario.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const CRIATIVOS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cal = JSON.parse(fs.readFileSync(path.join(CRIATIVOS, 'calendario.json'), 'utf8'));
const dias = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const fmtData = (d) => { const [a, m, dd] = d.split('-'); return `${dd}/${m} (${dias[new Date(`${d}T12:00:00`).getDay()]})`; };
const existe = (p) => p.includes('*') || fs.existsSync(path.join(CRIATIVOS, p));

const faltando = [];
const pubs = cal.publicacoes.filter((p) => p.data).sort((a, b) => (a.data + a.hora).localeCompare(b.data + b.hora));
let md = `# Calendário de publicações · Instagram @legareessence\n\nGerado por \`gerador/calendario.mjs\` a partir de \`calendario.json\` (edite o JSON, não este arquivo).\n\n`;
md += `Links: WhatsApp ${cal.links.whatsapp} · Catálogo ${cal.links.catalogo}\n\nHashtags base (somar às de cada post): \`${cal.hashtags_base}\`\n\n`;
md += `## Resumo\n\n| Data | Hora | Tipo | Peça | Status |\n|---|---|---|---|---|\n`;
for (const p of pubs) {
  if (!existe(p.peca)) faltando.push(p.peca);
  md += `| ${fmtData(p.data)} | ${p.hora} | ${p.tipo} | [${path.basename(p.peca.replace(/\/$/, ''))}](${p.peca}) | ${p.status} |\n`;
}
md += `\n## Posts do feed e reels, com legenda\n`;
for (const p of pubs.filter((x) => x.tipo !== 'story')) {
  md += `\n### ${fmtData(p.data)} · ${p.hora} · ${p.tipo}\n\n**Peça:** [${p.peca}](${p.peca})${p.capa ? ` · capa: [${p.capa}](${p.capa})` : ''}  \n**CTA:** ${p.cta} · **Status:** ${p.status}\n`;
  if (p.observacao) md += `**Obs.:** ${p.observacao}\n`;
  md += `\n\`\`\`text\n${p.legenda}\n\n${p.hashtags} ${cal.hashtags_base}\n\`\`\`\n`;
}
md += `\n## Stories\n\n| Data | Hora | Peça | O que fazer |\n|---|---|---|---|\n`;
for (const p of pubs.filter((x) => x.tipo === 'story')) md += `| ${fmtData(p.data)} | ${p.hora} | [${path.basename(p.peca)}](${p.peca}) | ${p.legenda.replace(/\|/g, '/')} |\n`;
md += `\n## Reserva\n\n`;
for (const p of cal.publicacoes.filter((x) => !x.data)) md += `- **${p.tipo}** · ${p.peca}: ${p.legenda}\n`;
fs.writeFileSync(path.join(CRIATIVOS, 'calendario.md'), md);
console.log(`calendario.md: ${pubs.length} publicações.`);
if (faltando.length) { console.error('Arquivos que não existem:\n  ' + faltando.join('\n  ')); process.exitCode = 1; }
