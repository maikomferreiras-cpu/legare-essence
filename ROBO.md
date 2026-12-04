# Robô de vendas da Legare Essence

O robô atende no WhatsApp, no Messenger e no Direct do Instagram com o Claude (Sonnet 5.5). Ele tira dúvidas pelo catálogo, manda fotos e fecha a venda (item, nome, entrega ou retirada em Governador Valadares, pagamento). Depois ele avisa o dono no **Telegram** e baixa o estoque.

- Código: `frontend/api/` (funções da Vercel). O catálogo do robô (`api/_lib/catalogo.json`) é gerado por `python catalogo/gerar-catalogo.py`.
- Dados: Upstash Redis (conversas, vendas, estoque ao vivo). O site lê o estoque ao vivo em `/api/estoque`.
- Diagnóstico: https://legare-essence-projeto-4.vercel.app/api/status (mostra o que falta, nunca mostra segredos, e liga o webhook do Telegram).

## Configuração (uma vez)

Toda chave vai em **Vercel → projeto legare-essence → Settings → Environment Variables** (ambiente Production). Depois de salvar, faça **Redeploy** do último deploy.

### 1. Claude (Anthropic)
1. Em console.anthropic.com → API Keys → Create Key. Cole em `ANTHROPIC_API_KEY`.
2. Em Settings → Limits, defina um limite de gasto mensal (sugestão: US$ 20).

### 2. Banco de dados (Upstash Redis, gratuito)
Na Vercel, abra o projeto e vá em Storage → Create Database → **Upstash for Redis** (plano Free) → conecte ao projeto `legare-essence`. As variáveis `KV_REST_API_URL` e `KV_REST_API_TOKEN` entram sozinhas.

### 3. Avisos no Telegram
1. No Telegram, fale com **@BotFather** → `/newbot` → escolha nome e usuário (ex.: `legare_vendas_bot`). Copie o token para `TELEGRAM_BOT_TOKEN`.
2. Redeploy, depois abra `/api/status` (deve mostrar `telegram_webhook: ok`).
3. Abra o seu bot no Telegram e mande `/start` **logo em seguida**: o primeiro `/start` vira o dono.

### 4. App na Meta (Messenger, Instagram e WhatsApp)
1. Em developers.facebook.com → Meus apps → Criar app → tipo **Empresa** (Business), ligado ao portfólio da Legare Essence.
2. Em Configurações do app → Básico, copie a **Chave secreta do app** para `META_APP_SECRET`.
3. Invente uma frase qualquer (ex.: `legare-perfume-2026`) e coloque em `META_VERIFY_TOKEN`. Use a mesma frase nos webhooks abaixo.

### 5. Messenger e Instagram
1. No app, adicione o produto **Messenger** → Configurações da API do Messenger.
2. Webhook: URL `https://legare-essence-projeto-4.vercel.app/api/messenger`, token de verificação = `META_VERIFY_TOKEN`. Assine `messages` e `messaging_postbacks`.
3. Conecte a **Página** Legare Essence e gere o token → `PAGE_ACCESS_TOKEN`. Esse token não expira.
4. Instagram: o @legareessence precisa ser conta profissional vinculada a essa Página. Na seção Instagram das configurações do Messenger, assine o webhook `messages`. No app do Instagram, ative Configurações → Mensagens → Ferramentas conectadas → Permitir acesso às mensagens.
5. Enquanto o app está em **modo de desenvolvimento**, só quem tem função no app (você) recebe resposta. Para clientes reais, peça **Acesso avançado** a `pages_messaging` (e `instagram_manage_messages`) em Análise do app. A Meta leva alguns dias.

### 6. WhatsApp com o número (33) 99805-6536
O número **sai do app WhatsApp Business** e passa a ser só do robô. O histórico do app não vai para o robô.
1. No celular, salve o que for importante (exporte as conversas) e exclua a conta do WhatsApp Business nesse número (Configurações → Conta → Excluir conta). Sem isso a Meta não aceita o número.
2. No app da Meta, adicione o produto **WhatsApp** → Configuração da API → Adicionar número de telefone: nome de exibição "Legare Essence", categoria e verificação por SMS ou ligação.
3. Copie o **ID do número de telefone** para `WHATSAPP_PHONE_NUMBER_ID`.
4. Token permanente: em business.facebook.com → Configurações → Usuários → **Usuários do sistema** → Adicionar (Admin). Atribua o app e a conta do WhatsApp. Gere o token com `whatsapp_business_messaging` e `whatsapp_business_management`, validade **Nunca**, e cole em `WHATSAPP_TOKEN`.
5. WhatsApp → Configuração → Webhook: URL `https://legare-essence-projeto-4.vercel.app/api/whatsapp`, mesmo token de verificação. Assine o campo `messages`.

## Uso pelo Telegram
- O robô atende em nome da loja, sem dizer que é robô nem que vai "passar para um atendente". Se o cliente perguntar com sinceridade se é robô ou IA, ele não nega: diz que é a assistente virtual da Legare.
- Quando fecha uma venda ou não sabe algo, ele te avisa aqui e segue a conversa com o cliente ("vou confirmar e já te retorno"), sem pausar.
- **Responda** um aviso com uma instrução (ex.: "entrega amanhã às 15h"). O robô escreve ao cliente no tom da loja, envia e te mostra aqui o que mandou.
- Comece com `>` para mandar o texto exato ao cliente.
- `/vendas`, `/pago 12`, `/estoque`, `/estoque <id> <quantidade|livre>`, `/pausar` e `/ativar` (desliga e liga o robô em todas as conversas).
- Comprovantes e fotos que o cliente manda são encaminhados para cá.

## Custos
Sonnet 5.5 com o catálogo em cache sai por cerca de US$ 0,01 a 0,015 por resposta, ou US$ 0,15 a 0,25 por conversa de venda. US$ 100 dão para algo em torno de 7 a 10 mil respostas. Há um freio de 400 respostas por dia e 60 por conversa (variáveis `ROBO_LIMITE_DIARIO` e `ROBO_LIMITE_CONVERSA`).
