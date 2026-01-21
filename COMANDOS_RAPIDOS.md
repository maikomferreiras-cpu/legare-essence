# ⚡ COMANDOS RÁPIDOS - LEGARE ESSENCE

## 🔥 SETUP RÁPIDO LOCAL

### Backend
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Configure .env primeiro!
nano .env

uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

### Frontend
```bash
cd frontend
yarn install

# Configure .env primeiro!
nano .env

yarn start
```

---

## 📝 TEMPLATES DE .ENV

### backend/.env
```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=legare_essence
SECRET_KEY=GERAR_CHAVE_FORTE_AQUI
CORS_ORIGINS=*
```

### frontend/.env
```env
REACT_APP_BACKEND_URL=http://localhost:8001
```

---

## 🔑 GERAR SECRET_KEY

```bash
# Python
python3 -c "import secrets; print(secrets.token_urlsafe(32))"

# Resultado exemplo:
# xK9mP2nL5rQ8tY7vW4zB6dF3hJ1gC0sA5uE9iO7pM4
```

---

## 🚀 DEPLOY VERCEL (Frontend)

```bash
cd frontend
npm install -g vercel
vercel login
vercel

# No dashboard Vercel:
# Settings > Environment Variables
# REACT_APP_BACKEND_URL = https://seu-backend.railway.app
```

---

## 🚂 DEPLOY RAILWAY (Backend + MongoDB)

```bash
# 1. Criar conta em railway.app
# 2. New Project > Add Service > MongoDB
# 3. New Service > GitHub Repo > /backend
# 4. Configure env vars:
#    MONGO_URL = (auto-gerada pelo Railway)
#    DB_NAME = legare_essence
#    SECRET_KEY = (sua chave forte)
#    CORS_ORIGINS = *
# 5. Start command: uvicorn server:app --host 0.0.0.0 --port $PORT
```

---

## 🗄️ MONGODB ATLAS (Gratuito)

```bash
# 1. Criar conta em mongodb.com/cloud/atlas
# 2. Create Cluster (M0 Free)
# 3. Create Database User
# 4. Network Access > Add IP: 0.0.0.0/0
# 5. Copiar Connection String:

mongodb+srv://usuario:senha@cluster.mongodb.net/legare_essence?retryWrites=true&w=majority
```

---

## 📦 BUILD PRODUÇÃO

### Frontend
```bash
cd frontend
yarn build
# Pasta /build pronta para deploy
```

### Backend
```bash
cd backend
pip install gunicorn
gunicorn server:app --workers 2 --worker-class uvicorn.workers.UvicornWorker --bind 0.0.0.0:8001
```

---

## 🔧 TROUBLESHOOTING

### Erro: Module not found
```bash
# Backend
pip install -r requirements.txt

# Frontend
yarn install
```

### Erro: CORS
```python
# backend/server.py
allow_origins=["https://seu-frontend.vercel.app"]
```

### Erro: MongoDB Connection
```bash
# Teste conexão:
mongosh "sua-connection-string"

# Verifique .env:
cat backend/.env
```

---

## 🎯 URL ATUAL DO BACKEND (EMERGENT)

```
https://legare-parfum.preview.emergentagent.com/api
```

Substitua por sua nova URL após deploy.

---

## ✅ CHECKLIST FINAL

- [ ] Backend rodando
- [ ] Frontend rodando
- [ ] MongoDB conectado
- [ ] Admin funcional em /admin/login
- [ ] Produtos aparecendo
- [ ] Carrinho funcionando
- [ ] Credenciais alteradas

---

## 📞 LINKS ÚTEIS

- **Vercel:** https://vercel.com
- **Railway:** https://railway.app
- **MongoDB Atlas:** https://mongodb.com/cloud/atlas
- **Render:** https://render.com

---

**Pronto para exportar e hospedar! 🚀**
