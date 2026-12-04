// Diagnóstico sem segredos: mostra o que está configurado e liga o webhook do Telegram.
const { config } = require('./_lib/config');
const { redis } = require('./_lib/redis');
const { tg, postJson } = require('./_lib/canais');
const segredo = require('./_lib/telegram-segredo');

async function GET() {
  const ok = (v) => (v ? 'ok' : 'FALTANDO');
  const s = {
    modelo: config.modelo,
    ANTHROPIC_API_KEY: ok(config.anthropicKey),
    META_APP_SECRET: ok(config.metaAppSecret),
    META_VERIFY_TOKEN: ok(config.metaVerifyToken),
    WHATSAPP_TOKEN: ok(config.whatsappToken),
    WHATSAPP_PHONE_NUMBER_ID: ok(config.whatsappPhoneId),
    PAGE_ACCESS_TOKEN: ok(config.pageToken),
    TELEGRAM_BOT_TOKEN: ok(config.telegramToken),
    redis: ok(config.redisUrl && config.redisToken),
  };
  if (config.redisUrl) {
    try {
      const r = redis();
      s.dono_telegram_vinculado = (await r.get('dono:telegram')) ? 'sim' : 'não (mande /start ao bot)';
      s.robo = (await r.get('robo:pausado')) ? 'PAUSADO' : 'ativo';
      s.vendas = await r.llen('vendas');
    } catch (e) {
      s.redis = `erro: ${e.message}`;
    }
  }
  if (config.telegramToken) {
    const res = await postJson(tg('setWebhook'), {
      url: `${config.site}/api/telegram`,
      secret_token: segredo(),
      allowed_updates: ['message'],
    });
    s.telegram_webhook = res.ok ? 'ok' : `erro: ${res.description || 'desconhecido'}`;
    const eu = await (await fetch(tg('getMe'))).json();
    if (eu.ok) s.telegram_bot = `@${eu.result.username}`;
  }
  return Response.json(s, { headers: { 'Cache-Control': 'no-store' } });
}

module.exports = { GET };
