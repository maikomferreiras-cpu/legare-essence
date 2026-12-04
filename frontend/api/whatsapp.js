// Webhook do WhatsApp Cloud API: https://<site>/api/whatsapp
const { waitUntil } = require('@vercel/functions');
const { config } = require('./_lib/config');
const { assinaturaMetaValida } = require('./_lib/canais');
const { receber } = require('./_lib/robo');

// Verificação do webhook (feita uma vez pela Meta ao salvar a URL).
function GET(request) {
  const q = new URL(request.url).searchParams;
  if (q.get('hub.mode') === 'subscribe' && config.metaVerifyToken && q.get('hub.verify_token') === config.metaVerifyToken) {
    return new Response(q.get('hub.challenge'), { status: 200 });
  }
  return new Response('Forbidden', { status: 403 });
}

async function POST(request) {
  const bruto = await request.text();
  if (!assinaturaMetaValida(bruto, request.headers.get('x-hub-signature-256'))) return new Response('assinatura inválida', { status: 401 });
  const corpo = JSON.parse(bruto);
  const tarefas = [];
  for (const entrada of corpo.entry || []) {
    for (const mudanca of entrada.changes || []) {
      const v = mudanca.value || {};
      if (v.metadata?.phone_number_id && config.whatsappPhoneId && v.metadata.phone_number_id !== config.whatsappPhoneId) continue;
      const nomes = Object.fromEntries((v.contacts || []).map((c) => [c.wa_id, c.profile?.name]));
      for (const m of v.messages || []) {
        let texto = '';
        let midia = null;
        if (m.type === 'text') texto = m.text?.body || '';
        else if (m.type === 'button') texto = m.button?.text || '';
        else if (m.type === 'interactive') texto = m.interactive?.button_reply?.title || m.interactive?.list_reply?.title || '';
        else if (['image', 'audio', 'video', 'document', 'sticker'].includes(m.type)) {
          const d = m[m.type] || {};
          midia = { tipo: m.type, id: d.id, nome: d.filename };
          texto = d.caption || '';
        } else if (m.type === 'location') texto = `[Localização enviada: ${m.location?.latitude}, ${m.location?.longitude}${m.location?.address ? ` · ${m.location.address}` : ''}]`;
        else texto = `[O cliente enviou uma mensagem do tipo ${m.type}]`;
        tarefas.push(receber({ canal: 'whatsapp', destino: m.from, nome: nomes[m.from], id: m.id, texto, midia }).catch((e) => console.error(e)));
      }
    }
  }
  if (tarefas.length) waitUntil(Promise.all(tarefas));
  return new Response('ok', { status: 200 });
}

module.exports = { GET, POST };
