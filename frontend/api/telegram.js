// Webhook do bot do Telegram do dono: avisos de venda e atendimento humano.
const { config } = require('./_lib/config');
const { redis, lerEstoque, definirEstoque } = require('./_lib/redis');
const { responderTelegram } = require('./_lib/canais');
const { mensagemDoDono, lerMeta, rotulo } = require('./_lib/robo');
const segredo = require('./_lib/telegram-segredo');
const catalogo = require('./_lib/catalogo.json');

const AJUDA = `Comandos:
• Responda (arrastar/Responder) um aviso para mandar sua mensagem ao cliente. O robô fica quieto nessa conversa por 2h.
• /robo (respondendo um aviso): devolve a conversa ao robô.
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
  else if (cmd === '/robo') {
    if (!conversa) await resp('Use /robo respondendo um aviso da conversa.');
    else {
      await r.del(`humano:${conversa}`);
      await resp(`🤖 O robô voltou a atender ${rotulo(await lerMeta(conversa), conversa)}.`);
    }
  } else if (cmd === '/pausar') {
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
    if (!texto) await resp('Por enquanto só consigo repassar texto ao cliente.');
    else if (await mensagemDoDono(conversa, texto)) await resp('✉️ Enviado. O robô fica quieto nessa conversa por 2h (ou responda /robo).');
    else await resp('Não achei essa conversa.');
  } else {
    await resp(`Para falar com um cliente, responda o aviso da conversa dele.\n\n${AJUDA}`);
  }
  return new Response('ok');
}

module.exports = { POST };
