const { Redis } = require('@upstash/redis');
const { config } = require('./config');
const catalogo = require('./catalogo.json');

let cliente;
function redis() {
  if (!cliente) cliente = new Redis({ url: config.redisUrl, token: config.redisToken });
  return cliente;
}

const CHAVE_ESTOQUE = 'estoque:qtd';

// Copia para o Redis as quantidades numéricas do catálogo (ex.: Maleka = 1, miniaturas esgotadas = 0).
// HSETNX: nunca sobrescreve o que já mudou (vendas ou ajuste do dono).
async function garantirEstoque() {
  const r = redis();
  const controlados = catalogo.filter((p) => typeof p.estoque === 'number');
  const assinatura = controlados.map((p) => `${p.id}=${p.estoque}`).join(',');
  const versao = `estoque:seed:${require('crypto').createHash('sha1').update(assinatura).digest('hex').slice(0, 12)}`;
  if (await r.get(versao)) return;
  for (const p of controlados) await r.hsetnx(CHAVE_ESTOQUE, p.id, p.estoque);
  await r.set(versao, 1);
}

async function lerEstoque() {
  await garantirEstoque();
  const h = (await redis().hgetall(CHAVE_ESTOQUE)) || {};
  const saida = {};
  for (const [id, q] of Object.entries(h)) saida[id] = Number(q);
  return saida;
}

// Baixa várias quantidades de uma vez; se algum item não tiver estoque, nada é baixado.
// Itens sem quantidade controlada (estoque null no catálogo) passam direto.
const LUA_BAIXA = `
for i = 1, #ARGV, 2 do
  local q = redis.call('HGET', KEYS[1], ARGV[i])
  if q and tonumber(q) < tonumber(ARGV[i+1]) then return ARGV[i] end
end
for i = 1, #ARGV, 2 do
  if redis.call('HEXISTS', KEYS[1], ARGV[i]) == 1 then
    redis.call('HINCRBY', KEYS[1], ARGV[i], -tonumber(ARGV[i+1]))
  end
end
return 'ok'`;

async function baixarEstoque(itens) {
  await garantirEstoque();
  const args = itens.flatMap((i) => [i.produto_id, String(i.quantidade)]);
  return redis().eval(LUA_BAIXA, [CHAVE_ESTOQUE], args);
}

async function definirEstoque(id, qtd) {
  await garantirEstoque();
  if (qtd === null) return redis().hdel(CHAVE_ESTOQUE, id);
  return redis().hset(CHAVE_ESTOQUE, { [id]: qtd });
}

module.exports = { redis, lerEstoque, baixarEstoque, definirEstoque };
