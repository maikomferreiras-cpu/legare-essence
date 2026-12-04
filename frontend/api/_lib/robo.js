// Cérebro do robô: recebe mensagens dos canais, conversa com o Claude e fecha vendas.
const Anthropic = require('@anthropic-ai/sdk').default;
const { config, loja } = require('./config');
const { redis, lerEstoque, baixarEstoque } = require('./redis');
const { PROMPT, FERRAMENTAS, catalogo, preco } = require('./prompt');
const canais = require('./canais');

const anthropic = new Anthropic({ apiKey: config.anthropicKey });
const porId = Object.fromEntries(catalogo.map((p) => [p.id, p]));
const PREFIXO = { whatsapp: 'wa', messenger: 'fb', instagram: 'ig' };
const NOME_CANAL = { whatsapp: 'WhatsApp', messenger: 'Messenger', instagram: 'Instagram' };
const DIAS = 60 * 60 * 24;
const MAX_MENSAGENS = 60;
const RESP = 'Responda esta mensagem com instruções para o robô (ou comece com > para mandar o texto exato ao cliente).';

const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
const agora = () =>
  new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', dateStyle: 'short', timeStyle: 'short' });
const chaveDe = (canal, destino) => `${PREFIXO[canal]}:${destino}`;

async function lerMeta(chave) {
  return redis().get(`meta:${chave}`);
}

function rotulo(meta, chave) {
  return `${meta?.nome || 'Cliente'} · ${NOME_CANAL[meta?.canal] || ''}${meta?.canal === 'whatsapp' ? ` +${meta.destino}` : ''} (${chave})`;
}

// ---------------- Entrada ----------------
// msg = { canal, destino, nome, id, texto, midia: { tipo, id|url, nome } }
async function receber(msg) {
  const r = redis();
  if (msg.id && !(await r.set(`visto:${msg.id}`, 1, { nx: true, ex: DIAS }))) return; // a Meta reenvia webhooks
  const chave = chaveDe(msg.canal, msg.destino);
  const metaAntiga = (await lerMeta(chave)) || {};
  const meta = { canal: msg.canal, destino: msg.destino, nome: msg.nome || metaAntiga.nome || null };
  await r.set(`meta:${chave}`, meta, { ex: 90 * DIAS });

  let texto = (msg.texto || '').trim();
  if (msg.midia) {
    const tipo = { image: 'uma imagem', audio: 'um áudio', video: 'um vídeo', document: 'um documento', sticker: 'uma figurinha' }[msg.midia.tipo] || 'um arquivo';
    if (msg.midia.tipo !== 'sticker') {
      await canais.encaminharMidiaAoDono(meta, chave, msg.midia, `📎 ${rotulo(meta, chave)} enviou ${tipo}${texto ? `: ${texto}` : ''}\nResponda esta mensagem para falar com o cliente.`);
    }
    const aviso =
      msg.midia.tipo === 'sticker'
        ? '[O cliente enviou uma figurinha.]'
        : `[O cliente enviou ${tipo}${msg.midia.tipo === 'audio' ? ', que você não consegue ouvir; peça com gentileza para escrever' : ''}. O arquivo já foi encaminhado ao dono da loja, nos bastidores.]`;
    texto = texto ? `${aviso}\n${texto}` : aviso;
  }
  if (!texto) return;

  // Robô pausado pelo dono (/pausar): só repassa ao Telegram.
  if (await r.get('robo:pausado')) {
    await r.rpush(`notas:${chave}`, `[Cliente, com o robô pausado]: ${texto}`);
    await r.expire(`notas:${chave}`, 30 * DIAS);
    if (!msg.midia) await canais.avisarDono(`💬 ${rotulo(meta, chave)}:\n${texto}\n\n(${RESP})`, chave);
    return;
  }

  await canais.marcarLido(meta, msg.id).catch(() => {});

  // Junta mensagens mandadas em sequência para responder uma vez só.
  const marca = msg.id || String(Date.now());
  await r.rpush(`fila:${chave}`, texto);
  await r.expire(`fila:${chave}`, DIAS);
  await r.set(`ultima:${chave}`, marca, { ex: 600 });
  await dormir(config.esperaAgrupar);
  if (String(await r.get(`ultima:${chave}`)) !== String(marca)) return; // uma mensagem mais nova vai responder

  await comTrava(chave, marca, async () => {
    const textos = [];
    let t;
    while ((t = await r.lpop(`fila:${chave}`)) !== null && t !== undefined) textos.push(String(t));
    if (textos.length) await responder(chave, meta, textos);
  });
}

// Uma resposta por vez em cada conversa.
async function comTrava(chave, marca, fn) {
  const r = redis();
  let travou = false;
  for (let i = 0; i < 25 && !travou; i++) {
    travou = await r.set(`trava:${chave}`, marca, { nx: true, ex: 120 });
    if (!travou) await dormir(2000);
  }
  if (!travou) return undefined;
  try {
    return await fn();
  } finally {
    if (String(await r.get(`trava:${chave}`)) === String(marca)) await r.del(`trava:${chave}`);
  }
}

// ---------------- Conversa com o Claude ----------------
async function dentroDoLimite(chave) {
  const r = redis();
  const dia = new Date().toISOString().slice(0, 10);
  const total = await r.incr(`uso:${dia}`);
  const conv = await r.incr(`uso:${dia}:${chave}`);
  if (total === 1) await r.expire(`uso:${dia}`, 3 * DIAS);
  if (conv === 1) await r.expire(`uso:${dia}:${chave}`, 3 * DIAS);
  return total <= config.limiteDiario && conv <= config.limitePorConversa;
}

function cortarHistorico(mensagens) {
  if (mensagens.length <= MAX_MENSAGENS) return mensagens;
  let inicio = mensagens.length - MAX_MENSAGENS;
  // começa sempre numa mensagem do cliente com texto (nunca num tool_result solto)
  while (inicio < mensagens.length) {
    const m = mensagens[inicio];
    if (m.role === 'user' && Array.isArray(m.content) && m.content.every((b) => b.type === 'text')) break;
    inicio++;
  }
  return mensagens.slice(inicio);
}

async function responder(chave, meta, textos, { doDono = false } = {}) {
  const r = redis();
  if (!doDono && !(await dentroDoLimite(chave))) {
    await canais.enviarTexto(meta, 'Recebi sua mensagem! ✨ Já te retorno por aqui.');
    await r.rpush(`notas:${chave}`, ...textos);
    await canais.avisarDono(`⚠️ Limite diário do robô atingido; ele não respondeu ${rotulo(meta, chave)}:\n${textos.join('\n')}\n\n(Comece com > para mandar o texto exato ao cliente.)`, chave);
    return '';
  }

  const salvo = (await r.get(`conv:${chave}`)) || { mensagens: [] };
  const mensagens = salvo.mensagens;
  const notas = [];
  let n;
  while ((n = await r.lpop(`notas:${chave}`)) !== null && n !== undefined) notas.push(String(n));

  const tamanhoAntes = mensagens.length;
  const cabecalho =`[${NOME_CANAL[meta.canal]} · ${agora()}${meta.nome ? ` · nome no perfil: ${meta.nome}` : ''}]`;
  mensagens.push({ role: 'user', content: [{ type: 'text', text: [cabecalho, ...notas, ...textos].join('\n') }] });

  let resposta = '';
  try {
    for (let volta = 0; volta < 8; volta++) {
      const res = await anthropic.beta.messages.create({
        model: config.modelo,
        max_tokens: 16000,
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
        output_config: { effort: 'low' },
        cache_control: { type: 'ephemeral' },
        system: [{ type: 'text', text: PROMPT, cache_control: { type: 'ephemeral' } }],
        tools: FERRAMENTAS,
        messages: mensagens,
      });
      console.log('uso', JSON.stringify(res.usage));
      mensagens.push({ role: 'assistant', content: res.content });

      if (res.stop_reason === 'refusal') {
        resposta = 'Vou confirmar isso e já te retorno por aqui, tudo bem? 🖤';
        await canais.avisarDono(`⚠️ O robô não respondeu ${rotulo(meta, chave)}. Última mensagem:\n${textos.join('\n')}`, chave);
        break;
      }
      if (res.stop_reason === 'pause_turn') continue;

      const usos = res.content.filter((b) => b.type === 'tool_use');
      if (res.stop_reason !== 'tool_use' || !usos.length) {
        resposta = res.content.filter((b) => b.type === 'text').map((b) => b.text).join('\n').trim();
        break;
      }
      const resultados = [];
      for (const uso of usos) {
        let conteudo;
        let erro = false;
        try {
          conteudo = await executar(uso.name, uso.input || {}, { chave, meta });
        } catch (e) {
          console.error('Ferramenta falhou', uso.name, e);
          conteudo = `Erro: ${e.message}`;
          erro = true;
        }
        resultados.push({ type: 'tool_result', tool_use_id: uso.id, content: conteudo, is_error: erro || undefined });
      }
      mensagens.push({ role: 'user', content: resultados });
    }
  } catch (e) {
    console.error('Falha no Claude', e instanceof Anthropic.APIError ? `${e.status} ${e.message}` : e);
    // desfaz a mensagem pendente para não quebrar o histórico; o texto volta como nota
    mensagens.length = tamanhoAntes;
    await r.rpush(`notas:${chave}`, ...notas, ...textos);
    await r.set(`conv:${chave}`, { mensagens: cortarHistorico(mensagens) }, { ex: 30 * DIAS });
    await canais.enviarTexto(meta, 'Recebi sua mensagem! ✨ Já te respondo por aqui.');
    await canais.avisarDono(`⚠️ O robô teve um erro ao responder ${rotulo(meta, chave)}:\n${textos.join('\n')}\n\n(${RESP})`, chave);
    return '';
  }

  // a conversa precisa terminar numa resposta do assistente
  if (mensagens[mensagens.length - 1].role !== 'assistant') {
    mensagens.push({ role: 'assistant', content: [{ type: 'text', text: resposta || 'Um instante, por favor.' }] });
  }
  await r.set(`conv:${chave}`, { mensagens: cortarHistorico(mensagens) }, { ex: 30 * DIAS });
  if (resposta) await canais.enviarTexto(meta, resposta);
  return resposta;
}

// ---------------- Ferramentas ----------------
async function executar(nome, entrada, ctx) {
  if (nome === 'consultar_estoque') {
    const estoque = await lerEstoque();
    return (entrada.produto_ids || [])
      .map((id) => {
        const p = porId[id];
        if (!p || p.ativo === false) return `${id}: não existe no catálogo`;
        const q = id in estoque ? estoque[id] : null;
        const disp = q === null ? 'disponível' : q > 0 ? `disponível (${q} unidade${q > 1 ? 's' : ''})` : 'ESGOTADO';
        return `${id}: ${p.nome} · ${preco(p.preco)} · ${disp}`;
      })
      .join('\n');
  }

  if (nome === 'enviar_foto') {
    const p = porId[entrada.produto_id];
    if (!p || !p.imagem) return 'Produto sem foto no catálogo.';
    await canais.enviarImagem(ctx.meta, `${config.site}${encodeURI(p.imagem)}`, `${p.nome} · ${preco(p.preco)}`);
    return `Foto do ${p.nome} enviada.`;
  }

  if (nome === 'chamar_dono') {
    await canais.avisarDono(
      `🙋 Chamado do robô: ${entrada.motivo}\n${rotulo(ctx.meta, ctx.chave)}\n\n${entrada.resumo}\n\n(${RESP})`,
      ctx.chave,
    );
    return 'Dono avisado nos bastidores. Diga ao cliente que vai confirmar e já retorna, sem mencionar o dono nem transferência, e siga ajudando no que puder.';
  }

  if (nome === 'registrar_venda') return registrarVenda(entrada, ctx);
  return 'Ferramenta desconhecida.';
}

async function registrarVenda(e, ctx) {
  const itens = (e.itens || []).map((i) => ({ produto_id: i.produto_id, quantidade: Math.max(1, parseInt(i.quantidade, 10) || 1) }));
  if (!itens.length) throw new Error('nenhum item informado');
  for (const i of itens) {
    const p = porId[i.produto_id];
    if (!p || p.ativo === false) throw new Error(`produto ${i.produto_id} não existe no catálogo`);
    if (typeof p.preco !== 'number') throw new Error(`${p.nome} não tem preço definido; use chamar_dono`);
  }
  if (e.modalidade === 'entrega' && !(e.endereco || '').trim()) throw new Error('endereço obrigatório para entrega');
  if (e.pagamento === 'cartao_entrega' && e.modalidade !== 'entrega') throw new Error('cartão na entrega só vale para entrega');

  const baixa = await baixarEstoque(itens);
  if (baixa !== 'ok') return `Não foi possível registrar: ${porId[baixa]?.nome || baixa} está esgotado. Avise o cliente e ofereça outra opção.`;

  const r = redis();
  const numero = await r.incr('pedido:seq');
  const total = itens.reduce((s, i) => s + porId[i.produto_id].preco * i.quantidade, 0);
  const venda = {
    numero,
    data: new Date().toISOString(),
    conversa: ctx.chave,
    canal: ctx.meta.canal,
    contato: ctx.meta.canal === 'whatsapp' ? `+${ctx.meta.destino}` : e.telefone_contato || null,
    cliente: e.nome_cliente,
    telefone: e.telefone_contato || null,
    itens: itens.map((i) => ({ ...i, nome: porId[i.produto_id].nome, preco: porId[i.produto_id].preco })),
    total,
    modalidade: e.modalidade,
    endereco: e.endereco || null,
    preferencia_entrega: e.preferencia_entrega || null,
    pagamento: e.pagamento,
    observacoes: e.observacoes || null,
    status: 'aguardando pagamento',
  };
  await r.set(`venda:${numero}`, venda);
  await r.lpush('vendas', numero);

  const PAG = { pix: 'Pix (aguardando comprovante)', cartao_link: 'Cartão por link (ENVIE O LINK ao cliente)', cartao_entrega: 'Cartão na entrega (levar maquininha)' };
  await canais.avisarDono(
    [
      `🛍️ VENDA #${numero} · ${NOME_CANAL[ctx.meta.canal]}`,
      `Cliente: ${venda.cliente}${venda.contato ? ` · ${venda.contato}` : ''}${venda.telefone && venda.telefone !== venda.contato ? ` · tel ${venda.telefone}` : ''}`,
      ...venda.itens.map((i) => `• ${i.quantidade}x ${i.nome} (${preco(i.preco)})`),
      `Total: ${preco(total)}`,
      `${e.modalidade === 'entrega' ? `Entrega: ${venda.endereco}` : 'Retirada em Governador Valadares'}`,
      `Preferência do cliente: ${venda.preferencia_entrega || 'não informada'}`,
      `Pagamento: ${PAG[e.pagamento]}`,
      venda.observacoes && `Obs.: ${venda.observacoes}`,
      '',
      RESP,
    ]
      .filter((l) => l !== null && l !== undefined && l !== false)
      .join('\n'),
    ctx.chave,
  );

  const instrucoes = {
    pix: `Pix: chave ${loja.pix.tipo} ${loja.pix.chave}, titular ${loja.pix.titular}, valor ${preco(total)}. Peça o comprovante aqui na conversa.`,
    cartao_link: 'A loja vai enviar o link de pagamento por aqui em breve.',
    cartao_entrega: 'O pagamento é feito no cartão na hora da entrega.',
  }[e.pagamento];
  return `Pedido #${numero} registrado. Total ${preco(total)}. ${instrucoes} O dono foi avisado nos bastidores. Diga ao cliente que a loja vai confirmar o dia e horário da ${e.modalidade} por aqui (preferência do cliente: ${e.preferencia_entrega || 'não informada'}).`;
}

// Mensagem escrita pelo dono no Telegram para um cliente.
async function mensagemDoDono(chave, texto) {
  const meta = await lerMeta(chave);
  if (!meta) return false;
  await canais.enviarTexto(meta, texto);
  const r = redis();
  await r.rpush(`notas:${chave}`, `[Mensagem já enviada ao cliente pela loja, às ${agora()}]: ${texto}`);
  await r.expire(`notas:${chave}`, 30 * DIAS);
  return true;
}

// Instrução do dono (Telegram): o robô escreve ao cliente no tom da loja e devolve o texto enviado.
async function instrucaoDoDono(chave, instrucao) {
  const meta = await lerMeta(chave);
  if (!meta) return null;
  const resposta = await comTrava(chave, `dono-${Date.now()}`, () =>
    responder(chave, meta, [`[Instrução do dono, às ${agora()} (o cliente não vê)]: ${instrucao}`], { doDono: true }),
  );
  return resposta === undefined ? null : resposta;
}

module.exports = { receber, mensagemDoDono, instrucaoDoDono, lerMeta, rotulo };
