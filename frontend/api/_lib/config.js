// Configuração do robô de vendas. Segredos ficam só nas variáveis de ambiente da Vercel.
const env = process.env;

const config = {
  site: env.SITE_URL || 'https://legare-essence-projeto-4.vercel.app',
  modelo: env.ROBO_MODELO || 'claude-sonnet-5-5',
  graphVersao: env.META_GRAPH_VERSION || 'v24.0',

  anthropicKey: env.ANTHROPIC_API_KEY,
  metaAppSecret: env.META_APP_SECRET,
  metaVerifyToken: env.META_VERIFY_TOKEN,
  whatsappToken: env.WHATSAPP_TOKEN,
  whatsappPhoneId: env.WHATSAPP_PHONE_NUMBER_ID,
  pageToken: env.PAGE_ACCESS_TOKEN,
  telegramToken: env.TELEGRAM_BOT_TOKEN,
  redisUrl: env.KV_REST_API_URL || env.UPSTASH_REDIS_REST_URL,
  redisToken: env.KV_REST_API_TOKEN || env.UPSTASH_REDIS_REST_TOKEN,

  // Freios de gasto: acima disso o robô só avisa o dono e responde com mensagem fixa.
  limiteDiario: Number(env.ROBO_LIMITE_DIARIO || 400), // respostas do Claude por dia (todas as conversas)
  limitePorConversa: Number(env.ROBO_LIMITE_CONVERSA || 60), // por conversa, por dia
  esperaAgrupar: Number(env.ROBO_ESPERA_MS || 3500), // junta mensagens enviadas em sequência
};

// Dados da loja informados pelo dono (não inventar nada além disto).
const loja = {
  nome: 'Legare Essence',
  cidade: 'Governador Valadares - MG',
  instagram: '@legareessence',
  pix: { chave: '62.742.662/0001-94', tipo: 'CNPJ', titular: 'Bianca Ramos Araujo' },
};

module.exports = { config, loja };
