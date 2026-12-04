// Webhook do bot do Telegram do dono: avisos de venda e instruções para o robô.
const { waitUntil } = require('@vercel/functions');
const { config } = require('./_lib/config');
const { redis, lerEstoque, definirEstoque } = require('./_lib/redis');
const { responderTelegram } = require('./_lib/canais');
const { mensagemDoDono, instrucaoDoDono } = require('./_lib/robo');
const { avisarDono } = require('./_lib/canais');
const segredo = require('./_lib/telegram-segredo');
const catalogo = require('./_lib/catalogo.json');

const AJUDA = `Comandos:
• Responda um aviso (deslize ou "Responder") com uma INSTRUÇÃO, ex.: "entrega amanhã às 15h". O robô escreve ao cliente no tom da loja, envia e te mostra o que mandou.
• Comece com > para mandar o texto exato ao cliente, ex.: "> Oi Maria, saio agora para entregar!".
• /vendas: últimas vendas.
• /pago 12: marca a venda #12 como paga.
• /estoque: itens com quantidade controlada.
• /estoque club-de-nuit-maleka-armaf 0: define a quantidade (use "livre" para não controlar).
• /pausar e /ativar: desliga/liga o robô em todas as conversas (as mensagens vêm para cá).`;

async function POST(request) {
  if (!config.telegramToken || request.headers.get('x-telegram-bot-api-secret-token') !== segredo()) {
    return new Response('forbidden', { status: 403 });
  }
  const upd = await request.json();
  const msg = upd.message;
  if (!msg || !msg.chat) return new Response('ok');
  const r = redis();
  const chat = String(msg.chat.id);
  const dono = await r.get('dono:telegram');
  const texto = (msg.text || msg.caption || '').trim();

  // Vínculo: o primeiro /start depois da instalação vira o dono.
  if (!dono) {
    if (texto.startsWith('/start') && msg.chat.type === 'private') {
      await r.set('dono:telegram', chat);
      await responderTelegram(chat, `✅ Pronto! Os avisos de venda da Legare Essence vão chegar aqui.\n\n${AJUDA}`);
    }
    return new Response('ok');
  }
  if (String(dono) !== chat) return new Response('ok'); // ignora qualquer outra pessoa

  const cmd = texto.split(/\s+/)[0].toLowerCase().replace(/@.*$/, '');
  const resp = (t) => responderTelegram(chat, t);
  const respondendo = msg.reply_to_message?.message_id;
  const conversa = respondendo ? await r.get(`tg:msg:${respondendo}`) : null;

  if (cmd === '/start' || cmd === '/ajuda' || cmd === '/help') await resp(AJUDA);
  else if (cmd === '/pausar') {
    await r.set('robo:pausado', 1);
    await resp('⏸️ Robô pausado. Todas as mensagens dos clientes vão chegar aqui. Use /ativar para religar.');
  } else if (cmd === '/ativar') {
    await r.del('robo:pausado');
    await resp('▶️ Robô ativo de novo.');
  } else if (cmd === '/vendas') {
    const nums = (await r.lrange('vendas', 0, 9)) || [];
    if (!nums.length) await resp('Nenhuma venda registrada ainda.');
    else {
      const linhas = [];
      for (const n of nums) {
        const v = await r.get(`venda:${n}`);
        if (v) linhas.push(`#${v.numero} ${new Date(v.data).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' })} · ${v.cliente} · ${v.itens.map((i) => `${i.quantidade}x ${i.nome}`).join(', ')} · R$ ${v.total.toFixed(2).replace('.', ',')} · ${v.status}`);
      }
      await resp(linhas.join('\n'));
    }
  } else if (cmd === '/pago') {
    const n = texto.split(/\s+/)[1];
    const v = n && (await r.get(`venda:${n}`));
    if (!v) await resp('Venda não encontrada. Ex.: /pago 12');
    else {
      v.status = 'pago';
      await r.set(`venda:${n}`, v);
      await resp(`✅ Venda #${n} marcada como paga.`);
    }
  } else if (cmd === '/estoque') {
    const [, id, qtd] = texto.split(/\s+/);
    if (id) {
      if (!catalogo.some((p) => p.id === id)) await resp('Produto não encontrado. Use o id exatamente como aparece em /estoque ou no catálogo.');
      else if (qtd === 'livre') {
        await definirEstoque(id, null);
        await resp(`${id}: quantidade não controlada.`);
      } else if (/^\d+$/.test(qtd || '')) {
        await definirEstoque(id, Number(qtd));
        await resp(`${id}: ${qtd} unidade(s).`);
      } else await resp('Ex.: /estoque yara-lattafa 2');
    } else {
      const e = await lerEstoque();
      const nomes = Object.fromEntries(catalogo.map((p) => [p.id, p.nome]));
      const linhas = Object.entries(e)
        .filter(([, q]) => q > 0)
        .map(([i, q]) => `${q}x ${nomes[i] || i} (${i})`);
      const esgotados = Object.values(e).filter((q) => q <= 0).length;
      await resp(`Quantidades controladas:\n${linhas.join('\n') || 'nenhuma'}\n(${esgotados} item(ns) esgotado(s))\n\nItens fora da lista estão como "disponível" sem contagem. Ids dos perfumes:\n${catalogo.filter((p) => p.tipo === 'perfume').map((p) => p.id).join('\n')}`);
    }
  } else if (conversa) {
    if (!texto) await resp('Por enquanto só consigo usar texto.');
    else if (texto.startsWith('>')) {
      const literal = texto.slice(1).trim();
      if (literal && (await mensagemDoDono(conversa, literal))) await avisarDono(`✉️ Enviado exatamente:
${literal}`, conversa);
      else await resp('Não achei essa conversa.');
    } else {
      await resp('⏳ Entendido, escrevendo ao cliente...');
      waitUntil(
        instrucaoDoDono(conversa, texto)
          .then((enviado) =>
            avisarDono(enviado ? `✉️ Enviei ao cliente:
${enviado}` : enviado === '' ? '⚠️ O robô não gerou mensagem; tente de novo ou use >.' : 'Não achei essa conversa (ou ela está ocupada); tente de novo.', conversa),
          )
          .catch((e) => {
            console.error(e);
            return resp('⚠️ Erro ao processar a instrução; use > para mandar o texto exato.');
          }),
      );
    }
  } else {
    await resp(`Para falar com um cliente, responda o aviso da conversa dele.\n\n${AJUDA}`);
  }
  return new Response('ok');
}

module.exports = { POST };
