// Estoque ao vivo para o site: { id: quantidade } dos itens com quantidade controlada.
const { config } = require('./_lib/config');
const { lerEstoque } = require('./_lib/redis');

async function GET() {
  if (!config.redisUrl) return Response.json({});
  try {
    return Response.json(await lerEstoque(), { headers: { 'Cache-Control': 's-maxage=60, stale-while-revalidate=300' } });
  } catch (e) {
    console.error(e);
    return Response.json({});
  }
}

module.exports = { GET };
