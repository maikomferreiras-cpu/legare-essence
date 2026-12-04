const crypto = require('crypto');
const { config } = require('./config');
// Segredo do webhook do Telegram derivado do token (não precisa de outra variável).
module.exports = () => crypto.createHash('sha256').update(`legare-webhook:${config.telegramToken || ''}`).digest('hex').slice(0, 48);
