// Envio de mensagens: WhatsApp Cloud API, Messenger/Instagram (Graph API) e Telegram (avisos ao dono).
const crypto = require('crypto');
const { config } = require('./config');
const { redis } = require('./redis');

const graph = (caminho) => `https://graph.facebook.com/${config.graphVersao}/${caminho}`;

async function postJson(url, corpo, headers = {}) {
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(corpo),
  });
  const dados = await r.json().catch(() => ({}));
  if (!r.ok) console.error('Falha ao enviar', url.replace(/access_token=[^&]+/, 'access_token=***'), r.status, JSON.stringify(dados));
  return dados;
}

// Confere a assinatura X-Hub-Signature-256 que a Meta manda em todo webhook.
function assinaturaMetaValida(corpoBruto, cabecalho) {
  if (!config.metaAppSecret || !cabecalho) return false;
  const esperado = 'sha256=' + crypto.createHmac('sha256', config.metaAppSecret).update(corpoBruto).digest('hex');
  const a = Buffer.from(esperado);
  const b = Buffer.from(cabecalho);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// Divide textos longos em pedaços (Messenger aceita até 2000 caracteres).
function dividir(texto, max) {
  const partes = [];
  let resto = texto.trim();
  while (resto.length > max) {
    let corte = resto.lastIndexOf('\n', max);
    if (corte < max / 2) corte = resto.lastIndexOf(' ', max);
    if (corte < max / 2) corte = max;
    partes.push(resto.slice(0, corte).trim());
    resto = resto.slice(corte).trim();
  }
  if (resto) partes.push(resto);
  return partes;
}

// Ajusta a formatação: WhatsApp usa *negrito*; Messenger/Instagram não têm formatação.
function formatar(canal, texto) {
  let t = texto.replace(/^#+\s*/gm, '');
  t = t.replace(/\*\*(.+?)\*\*/g, '*$1*');
  if (canal !== 'whatsapp') t = t.replace(/\*(\S[^*]*?)\*/g, '$1').replace(/_(\S[^_]*?)_/g, '$1');
  return t;
}

// conversa = { canal: 'whatsapp'|'messenger'|'instagram', destino: id do cliente }
async function enviarTexto(conversa, texto) {
  const t = formatar(conversa.canal, texto);
  if (conversa.canal === 'whatsapp') {
    for (const parte of dividir(t, 4000)) {
      await postJson(
        graph(`${config.whatsappPhoneId}/messages`),
        { messaging_product: 'whatsapp', to: conversa.destino, type: 'text', text: { body: parte, preview_url: true } },
        { Authorization: `Bearer ${config.whatsappToken}` },
      );
    }
    return;
  }
  for (const parte of dividir(t, 1900)) {
    await postJson(graph(`me/messages?access_token=${encodeURIComponent(config.pageToken)}`), {
      recipient: { id: conversa.destino },
      messaging_type: 'RESPONSE',
      message: { text: parte },
    });
  }
}

async function enviarImagem(conversa, url, legenda) {
  if (conversa.canal === 'whatsapp') {
    return postJson(
      graph(`${config.whatsappPhoneId}/messages`),
      { messaging_product: 'whatsapp', to: conversa.destino, type: 'image', image: { link: url, caption: legenda || undefined } },
      { Authorization: `Bearer ${config.whatsappToken}` },
    );
  }
  return postJson(graph(`me/messages?access_token=${encodeURIComponent(config.pageToken)}`), {
    recipient: { id: conversa.destino },
    messaging_type: 'RESPONSE',
    message: { attachment: { type: 'image', payload: { url, is_reusable: true } } },
  });
}

async function marcarLido(conversa, idMensagem) {
  if (conversa.canal === 'whatsapp' && idMensagem) {
    await postJson(
      graph(`${config.whatsappPhoneId}/messages`),
      { messaging_product: 'whatsapp', status: 'read', message_id: idMensagem },
      { Authorization: `Bearer ${config.whatsappToken}` },
    );
  } else if (conversa.canal === 'messenger') {
    await postJson(graph(`me/messages?access_token=${encodeURIComponent(config.pageToken)}`), {
      recipient: { id: conversa.destino },
      sender_action: 'typing_on',
    });
  }
}

// ---------- Telegram (avisos e atendimento pelo dono) ----------
const tg = (metodo) => `https://api.telegram.org/bot${config.telegramToken}/${metodo}`;

async function donoChatId() {
  return redis().get('dono:telegram');
}

// Envia ao dono e lembra a qual conversa a mensagem se refere (para ele responder por "Responder").
async function avisarDono(texto, chaveConversa) {
  const chat = await donoChatId();
  if (!chat || !config.telegramToken) {
    console.error('Aviso ao dono não enviado (Telegram não vinculado):', texto.slice(0, 200));
    return null;
  }
  const r = await postJson(tg('sendMessage'), { chat_id: chat, text: texto.slice(0, 4000) });
  const idMsg = r?.result?.message_id;
  if (idMsg && chaveConversa) await redis().set(`tg:msg:${idMsg}`, chaveConversa, { ex: 60 * 60 * 24 * 30 });
  return idMsg;
}

async function responderTelegram(chatId, texto) {
  return postJson(tg('sendMessage'), { chat_id: chatId, text: texto.slice(0, 4000) });
}

// Encaminha ao dono fotos/documentos que o cliente mandou (ex.: comprovante de Pix).
async function encaminharMidiaAoDono(conversa, chaveConversa, midia, legenda) {
  const chat = await donoChatId();
  if (!chat || !config.telegramToken) return;
  try {
    let blob;
    let nome = 'arquivo';
    if (conversa.canal === 'whatsapp') {
      const auth = { Authorization: `Bearer ${config.whatsappToken}` };
      const info = await (await fetch(graph(midia.id), { headers: auth })).json();
      const bin = await fetch(info.url, { headers: auth });
      blob = new Blob([await bin.arrayBuffer()], { type: info.mime_type || 'application/octet-stream' });
      nome = midia.nome || `midia.${(info.mime_type || 'bin/bin').split('/')[1].split(';')[0]}`;
    } else {
      const bin = await fetch(midia.url);
      blob = new Blob([await bin.arrayBuffer()], { type: bin.headers.get('content-type') || 'application/octet-stream' });
      nome = midia.tipo === 'image' ? 'imagem.jpg' : 'arquivo';
    }
    const form = new FormData();
    form.append('chat_id', String(chat));
    form.append('caption', legenda.slice(0, 1000));
    const ehImagem = /^image\/(jpeg|png|webp)/.test(blob.type);
    form.append(ehImagem ? 'photo' : 'document', blob, nome);
    const r = await (await fetch(tg(ehImagem ? 'sendPhoto' : 'sendDocument'), { method: 'POST', body: form })).json();
    const idMsg = r?.result?.message_id;
    if (idMsg) await redis().set(`tg:msg:${idMsg}`, chaveConversa, { ex: 60 * 60 * 24 * 30 });
  } catch (e) {
    console.error('Falha ao encaminhar mídia', e);
    await avisarDono(`${legenda}\n(não consegui encaminhar o arquivo)`, chaveConversa);
  }
}

module.exports = {
  assinaturaMetaValida,
  enviarTexto,
  enviarImagem,
  marcarLido,
  avisarDono,
  responderTelegram,
  encaminharMidiaAoDono,
  tg,
  postJson,
};
