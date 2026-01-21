# 📦 GUIA DE EXPORTAÇÃO E DEPLOY - LEGARE ESSENCE

## 🎯 Estrutura do Projeto

```
/app
├── frontend/          # React App (Porta 3000)
├── backend/           # FastAPI (Porta 8001)
├── GUIA_ADMIN.md      # Manual do painel
├── SEGURANCA.md       # Guia de segurança
└── README_DEPLOY.md   # Este arquivo
```

---

## 📋 INFORMAÇÕES IMPORTANTES

### URL Atual do Backend (Emergent):
```
https://legare-parfum.preview.emergentagent.com/api
```

**Você precisará substituir esta URL** quando fizer deploy em outra plataforma.

---

## 🔧 ARQUIVOS E VARIÁVEIS DE AMBIENTE

### Backend (`/app/backend/.env`)
```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=legare_essence
SECRET_KEY=SuaChaveSecretaAqui123!@#MuitoForte
CORS_ORIGINS=*
```

**⚠️ IMPORTANTE:**
- `SECRET_KEY`: Gere uma chave forte (mínimo 32 caracteres)
- `MONGO_URL`: URL do seu MongoDB (local ou MongoDB Atlas gratuito)
- `DB_NAME`: Nome do banco de dados

### Frontend (`/app/frontend/.env`)
```env
REACT_APP_BACKEND_URL=https://seu-backend-url.com
```

**⚠️ IMPORTANTE:**
- Substitua pela URL onde você fizer deploy do backend
- NÃO inclua `/api` no final (o código já adiciona isso)

---

## 🚀 OPÇÕES DE HOSPEDAGEM GRATUITA

### Opção 1: Vercel (Frontend) + Railway (Backend + MongoDB)

#### 🎨 Frontend no Vercel (GRATUITO)
```bash
# 1. Instale Vercel CLI
npm install -g vercel

# 2. No diretório /app/frontend
cd /app/frontend
vercel login
vercel

# 3. Configure variáveis de ambiente no dashboard Vercel:
# REACT_APP_BACKEND_URL = https://seu-backend.railway.app
```

#### 🔧 Backend no Railway (GRATUITO)
```bash
# 1. Crie conta em railway.app
# 2. Crie novo projeto
# 3. Adicione serviço "MongoDB" (Railway fornece grátis)
# 4. Adicione serviço "Python" e conecte seu repositório
# 5. Configure variáveis de ambiente:
#    - MONGO_URL (Railway auto-gera quando você adiciona MongoDB)
#    - DB_NAME=legare_essence
#    - SECRET_KEY=SuaChaveForte123!@#
#    - CORS_ORIGINS=*

# 6. Configure start command no Railway:
# uvicorn server:app --host 0.0.0.0 --port $PORT
```

---

### Opção 2: Render (Tudo em um lugar) - GRATUITO

#### Frontend + Backend no Render
```bash
# 1. Crie conta em render.com

# BACKEND:
# - New Web Service
# - Connect repository
# - Root Directory: backend
# - Environment: Python 3
# - Build Command: pip install -r requirements.txt
# - Start Command: uvicorn server:app --host 0.0.0.0 --port $PORT
# - Environment Variables:
#   MONGO_URL=<mongodb-atlas-url>
#   DB_NAME=legare_essence
#   SECRET_KEY=<chave-forte>
#   CORS_ORIGINS=*

# FRONTEND:
# - New Static Site
# - Root Directory: frontend
# - Build Command: yarn install && yarn build
# - Publish Directory: build
# - Environment Variables:
#   REACT_APP_BACKEND_URL=https://seu-backend.onrender.com
```

---

### Opção 3: MongoDB Atlas (Banco Gratuito)

```bash
# 1. Crie conta em mongodb.com/cloud/atlas
# 2. Crie cluster gratuito (M0)
# 3. Crie database "legare_essence"
# 4. Crie usuário com senha
# 5. Whitelist IP: 0.0.0.0/0 (permitir de qualquer lugar)
# 6. Copie Connection String:
#    mongodb+srv://usuario:senha@cluster.mongodb.net/legare_essence
```

---

## 💻 COMANDOS PARA RODAR LOCALMENTE

### Pré-requisitos
```bash
# Node.js 18+ e Python 3.11+
node --version  # v18 ou superior
python3 --version  # 3.11 ou superior

# MongoDB rodando localmente
# Ou use MongoDB Atlas (gratuito)
```

### Backend
```bash
cd /app/backend

# Criar ambiente virtual
python3 -m venv venv
source venv/bin/activate  # Linux/Mac
# ou
venv\Scripts\activate  # Windows

# Instalar dependências
pip install -r requirements.txt

# Configurar .env (veja exemplo acima)
nano .env

# Rodar servidor
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

**Backend rodando em:** `http://localhost:8001`

### Frontend
```bash
cd /app/frontend

# Instalar dependências
yarn install
# ou
npm install

# Configurar .env (veja exemplo acima)
nano .env

# Rodar desenvolvimento
yarn start
# ou
npm start
```

**Frontend rodando em:** `http://localhost:3000`

---

## 📦 BUILD PARA PRODUÇÃO

### Frontend (Build otimizado)
```bash
cd /app/frontend

# Build produção
yarn build
# ou
npm run build

# Isso cria pasta /build com arquivos otimizados
# Use essa pasta para deploy em servidores estáticos
```

### Backend (Produção)
```bash
cd /app/backend

# Rodar com Gunicorn (mais robusto)
pip install gunicorn

gunicorn server:app \
  --workers 2 \
  --worker-class uvicorn.workers.UvicornWorker \
  --bind 0.0.0.0:8001
```

---

## 🔐 SEGURANÇA ANTES DO DEPLOY

### 1. Gerar SECRET_KEY forte
```bash
# Python
python3 -c "import secrets; print(secrets.token_urlsafe(32))"

# Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

### 2. Atualizar credenciais admin
- Acesse `/admin/profile` após deploy
- Altere email e senha padrão
- Use senha forte (12+ caracteres)

### 3. Configurar CORS (Produção)
```python
# backend/server.py
# Substitua allow_origins=["*"] por:
allow_origins=[
    "https://seu-dominio.com",
    "https://www.seu-dominio.com"
]
```

---

## 📝 CHECKLIST PRÉ-DEPLOY

- [ ] MongoDB configurado (local ou Atlas)
- [ ] SECRET_KEY gerado e configurado
- [ ] REACT_APP_BACKEND_URL atualizado no frontend
- [ ] MONGO_URL configurado no backend
- [ ] Dependências instaladas (requirements.txt e package.json)
- [ ] Build testado localmente
- [ ] Credenciais admin alteradas após primeiro acesso

---

## 🆘 SOLUÇÃO DE PROBLEMAS

### Erro: CORS Policy
**Problema:** Frontend não consegue acessar backend

**Solução:**
```python
# backend/server.py - Adicione domínio do frontend:
allow_origins=[
    "https://seu-frontend.vercel.app",
    "http://localhost:3000"  # desenvolvimento
]
```

### Erro: Connection refused (MongoDB)
**Problema:** Backend não conecta ao MongoDB

**Solução:**
- Verifique MONGO_URL no .env
- Se usar Atlas, verifique whitelist de IPs
- Teste conexão: `mongosh "sua-connection-string"`

### Erro: 502 Bad Gateway
**Problema:** Backend não está respondendo

**Solução:**
- Verifique logs do servidor
- Confirme que backend está rodando na porta correta
- Verifique variáveis de ambiente

---

## 📊 ESTRUTURA DE ARQUIVOS ESSENCIAIS

### Arquivos que você PRECISA levar:

```
/app/frontend/
├── public/
├── src/
│   ├── api.js              # Configuração API
│   ├── components/         # Componentes React
│   ├── contexts/          # AuthContext
│   ├── pages/             # AdminLogin, AdminDashboard, AdminProfile
│   ├── App.js
│   ├── App.css
│   └── index.css
├── package.json
├── .env                    # ⚠️ Configure antes do deploy
└── craco.config.js

/app/backend/
├── server.py              # API principal
├── models.py              # Modelos Pydantic
├── auth.py                # Autenticação JWT
├── requirements.txt
└── .env                   # ⚠️ Configure antes do deploy
```

---

## 🎁 RECURSOS ADICIONAIS

### Serviços Gratuitos Recomendados:

**Frontend:**
- ✅ Vercel (Build automático, CDN global, SSL grátis)
- ✅ Netlify (Alternativa ao Vercel)
- ✅ GitHub Pages (Apenas sites estáticos)

**Backend:**
- ✅ Railway (500h grátis/mês, auto-deploy)
- ✅ Render (750h grátis/mês)
- ✅ Fly.io (Máquinas compartilhadas grátis)

**Banco de Dados:**
- ✅ MongoDB Atlas (512MB grátis permanente)
- ✅ Railway MongoDB (5GB grátis)

**Domínio:**
- Freenom (domínios .tk, .ml, .ga grátis)
- Ou use subdomínio das plataformas (app.vercel.app)

---

## 📞 SUPORTE E RECURSOS

### Documentação Oficial:
- FastAPI: https://fastapi.tiangolo.com
- React: https://react.dev
- MongoDB: https://docs.mongodb.com
- Vercel: https://vercel.com/docs
- Railway: https://docs.railway.app

### Comunidades:
- Stack Overflow
- Reddit: r/webdev, r/reactjs, r/FastAPI
- Discord: FastAPI, React

---

## ✅ RESUMO RÁPIDO

### Para exportar e hospedar:

1. **Copie pasta `/app`** inteira
2. **Configure MongoDB** (Atlas ou local)
3. **Atualize `.env`** do backend e frontend
4. **Faça deploy:**
   - Frontend → Vercel/Netlify
   - Backend → Railway/Render
5. **Atualize REACT_APP_BACKEND_URL** no Vercel
6. **Acesse `/admin/profile`** e altere credenciais

---

**Desenvolvido com ❤️ para LEGARE ESSENCE**
*Versão 1.0.0 - Janeiro 2025*

**Boa sorte com seu deploy! 🚀**
