# 📂 ESTRUTURA DO PROJETO LEGARE ESSENCE

## Diretórios Principais

```
/app/
├── frontend/                    # React Application
│   ├── public/                 # Arquivos públicos
│   ├── src/
│   │   ├── api.js             # ⭐ Configuração da API (URL do backend)
│   │   ├── components/        # Componentes React
│   │   │   ├── Navigation.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Collection.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── admin/
│   │   │   │   └── ProductForm.jsx
│   │   │   └── ui/            # Shadcn UI components
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx # ⭐ Autenticação
│   │   ├── pages/
│   │   │   ├── AdminLogin.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   └── AdminProfile.jsx
│   │   ├── hooks/
│   │   │   └── use-toast.js
│   │   ├── App.js             # ⭐ Rotas principais
│   │   ├── App.css            # ⭐ Design System
│   │   ├── index.css          # ⭐ Tailwind + cores
│   │   └── mockData.js        # Dados exemplo (não usado)
│   ├── .env                    # ⚠️ CONFIGURAR: REACT_APP_BACKEND_URL
│   ├── package.json            # Dependências Node
│   ├── craco.config.js        # Config Webpack
│   └── tailwind.config.js     # Config Tailwind
│
├── backend/                     # FastAPI Application
│   ├── server.py              # ⭐ API principal
│   ├── models.py              # ⭐ Modelos Pydantic
│   ├── auth.py                # ⭐ JWT Authentication
│   ├── .env                   # ⚠️ CONFIGURAR: MONGO_URL, SECRET_KEY, DB_NAME
│   └── requirements.txt       # Dependências Python
│
├── GUIA_ADMIN.md              # 📖 Manual do painel admin
├── SEGURANCA.md               # 🔒 Guia de segurança
└── README_DEPLOY.md           # 🚀 Guia de deploy completo
```

---

## ⚠️ ARQUIVOS CRÍTICOS PARA CONFIGURAR

### 1. `/app/frontend/.env`
```env
REACT_APP_BACKEND_URL=https://seu-backend-url.com
```

### 2. `/app/backend/.env`
```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=legare_essence
SECRET_KEY=SuaChaveSecretaMuitoForte123!@#
CORS_ORIGINS=*
```

### 3. `/app/frontend/src/api.js` (Linha 3)
```javascript
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
```
Este arquivo lê automaticamente a variável de ambiente.

---

## 🔗 URL ATUAL DO BACKEND (EMERGENT)

```
https://legare-parfum.preview.emergentagent.com/api
```

**Você precisará substituir por sua nova URL** quando fizer deploy.

---

## 📦 DEPENDÊNCIAS

### Frontend (Node.js 18+)
```json
"dependencies": {
  "react": "^19.0.0",
  "react-dom": "^19.0.0",
  "react-router-dom": "^7.5.1",
  "axios": "^1.8.4",
  "@radix-ui/*": "várias versões",
  "lucide-react": "^0.507.0",
  "sonner": "^2.0.3",
  "tailwindcss": "^3.4.17"
}
```

### Backend (Python 3.11+)
```txt
fastapi==0.110.1
uvicorn==0.25.0
motor==3.3.1
pymongo==4.5.0
python-jose[cryptography]==3.5.0
passlib[bcrypt]==1.7.4
python-multipart==0.0.21
pydantic>=2.6.4
python-dotenv>=1.0.1
```

---

## 🎯 ROTAS DA API

### Públicas:
- `GET /api/` - Health check
- `GET /api/products` - Listar produtos ativos
- `GET /api/products/{id}` - Detalhes de produto

### Admin (Requer JWT):
- `POST /api/admin/login` - Login admin
- `GET /api/admin/me` - Info do admin atual
- `PATCH /api/admin/me/update` - Atualizar perfil
- `GET /api/admin/products` - Todos os produtos
- `POST /api/admin/products` - Criar produto
- `PUT /api/admin/products/{id}` - Editar produto
- `DELETE /api/admin/products/{id}` - Deletar produto
- `PATCH /api/admin/products/{id}/toggle` - Ativar/desativar

---

## 🔐 CREDENCIAIS PADRÃO

```
Email: admin@legareessence.com
Senha: admin123
```

**⚠️ ALTERE IMEDIATAMENTE** após o primeiro deploy!
Acesse: `/admin/profile`

---

## 🗃️ ESTRUTURA DO BANCO (MongoDB)

### Collection: `products`
```json
{
  "_id": ObjectId,
  "id": "uuid",
  "name": "string",
  "subtitle": "string",
  "description": "string",
  "price": number,
  "notes": {
    "top": "string",
    "heart": "string",
    "base": "string"
  },
  "fixation": "string",
  "occasion": "string",
  "volume": number,
  "image": "string (URL)",
  "featured": boolean,
  "active": boolean,
  "created_at": datetime,
  "updated_at": datetime
}
```

### Collection: `admins`
```json
{
  "_id": ObjectId,
  "id": "uuid",
  "email": "string",
  "name": "string",
  "password": "string (hashed)",
  "created_at": datetime
}
```

---

## 🚀 DEPLOY RÁPIDO

### Opção Mais Fácil: Vercel + Railway

1. **Backend no Railway:**
   ```bash
   - Criar projeto
   - Adicionar MongoDB
   - Deploy do /app/backend
   - Copiar URL: https://seu-app.railway.app
   ```

2. **Frontend no Vercel:**
   ```bash
   - Deploy do /app/frontend
   - Adicionar env var: REACT_APP_BACKEND_URL
   - Pronto!
   ```

---

## ✅ CHECKLIST DE EXPORTAÇÃO

- [ ] Copiar pasta `/app` completa
- [ ] Ler `README_DEPLOY.md` (guia completo)
- [ ] Configurar MongoDB (local ou Atlas)
- [ ] Gerar SECRET_KEY forte
- [ ] Atualizar `/app/backend/.env`
- [ ] Atualizar `/app/frontend/.env`
- [ ] Testar localmente antes do deploy
- [ ] Fazer deploy do backend primeiro
- [ ] Fazer deploy do frontend com URL do backend
- [ ] Acessar `/admin/profile` e alterar credenciais

---

## 📞 ARQUIVOS DE SUPORTE

- `README_DEPLOY.md` - Guia completo de deploy
- `GUIA_ADMIN.md` - Como usar o painel admin
- `SEGURANCA.md` - Boas práticas de segurança

---

**Projeto pronto para exportação! 🎉**
Todos os arquivos necessários estão em `/app/`
