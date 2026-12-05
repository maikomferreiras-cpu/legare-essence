// Webhook do Messenger e do Direct do Instagram (mesmo app da Meta): https://<site>/api/messenger
const { waitUntil } = require('@vercel/functions');
const { config } = require('./_lib/config');
const { assinaturaMetaValida } = require('./_lib/canais');
const { receber } = require('./_lib/robo');

function GET(request) {
  const q = new URL(request.url).searchParams;
  if (q.get('hub.mode') === 'subscribe' && config.metaVerifyToken && q.get('hub.verify_token') === config.metaVerifyToken) {
    return new Response(q.get('hub.challenge'), { status: 200 });
  }
  return new Response('Forbidden', { status: 403 });
}

async function POST(request) {
  const bruto = await request.text();
  if (!assinaturaMetaValida(bruto, request.headers.get('x-hub-signature-256'))) {
    console.warn('[messenger] assinatura inválida', bruto.slice(0, 120));
    return new Response('assinatura inválida', { status: 401 });
  }
  const corpo = JSON.parse(bruto);
  const canal = corpo.object === 'instagram' ? 'instagram' : 'messenger';
  console.log(`[messenger] evento ${corpo.object}: ${(corpo.entry || []).length} entrada(s)`);
  const tarefas = [];
  for (const entrada of corpo.entry || []) {
    for (const ev of entrada.messaging || []) {
      const m = ev.message;
      const remetente = ev.sender?.id;
      if (!remetente || remetente === entrada.id) continue; // mensagem da própria página/conta
      let texto = '';
      let midia = null;
      if (m) {
        if (m.is_echo) continue;
        texto = m.quick_reply?.payload && !m.text ? m.quick_reply.payload : m.text || '';
        const anexo = (m.attachments || [])[0];
        if (anexo) {
          if (['image', 'audio', 'video', 'file'].includes(anexo.type) && anexo.payload?.url) {
            midia = { tipo: anexo.type === 'file' ? 'document' : anexo.type, url: anexo.payload.url };
          } else if (!texto) texto = `[O cliente enviou: ${anexo.type}]`;
        }
      } else if (ev.postback) {
        texto = ev.postback.title || ev.postback.payload || '';
      } else continue; // leituras, entregas, reações
      tarefas.push(receber({ canal, destino: remetente, id: m?.mid || ev.postback?.mid, texto, midia }).catch((e) => console.error(e)));
    }
  }
  if (tarefas.length) waitUntil(Promise.all(tarefas));
  return new Response('EVENT_RECEIVED', { status: 200 });
}

module.exports = { GET, POST };
