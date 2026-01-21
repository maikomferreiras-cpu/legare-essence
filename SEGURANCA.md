# 🔒 GUIA DE SEGURANÇA - LEGARE ESSENCE

## ✅ COMO ALTERAR EMAIL E SENHA DO ADMIN

### Método Recomendado: Via Painel Admin

1. **Acesse o painel:**
   - URL: `http://seu-dominio.com/admin/login`
   - Faça login com credenciais atuais

2. **Navegue até Perfil:**
   - No dashboard, clique em **"Perfil"** no canto superior direito

3. **Altere suas informações:**

   **Para alterar Nome:**
   - Digite o novo nome
   - Clique em "Salvar Alterações"

   **Para alterar E-mail:**
   - Digite o novo e-mail
   - Clique em "Salvar Alterações"
   - ⚠️ Você será deslogado e precisará fazer login novamente

   **Para alterar Senha:**
   - Digite sua **Senha Atual**
   - Digite a **Nova Senha** (mínimo 6 caracteres)
   - **Confirme a Nova Senha**
   - Clique em "Salvar Alterações"
   - ⚠️ Você será deslogado e precisará fazer login novamente

---

## 🔐 PRIMEIRA ALTERAÇÃO APÓS ENTREGA

### Credenciais Padrão (MUDAR IMEDIATAMENTE):
```
Email: admin@legareessence.com
Senha: admin123
```

### Procedimento de Primeira Alteração:

1. Faça login com credenciais padrão
2. Vá em **Perfil**
3. Altere para suas credenciais definitivas:
   ```
   ✅ Email: seu-email-real@dominio.com
   ✅ Senha: SuaSenhaForte123!@#
   ```
4. Anote suas novas credenciais em local seguro
5. Faça login novamente com as novas credenciais

---

## 🛡️ BOAS PRÁTICAS DE SEGURANÇA

### Senha Forte:
- ✅ Mínimo 12 caracteres
- ✅ Combine letras maiúsculas e minúsculas
- ✅ Inclua números
- ✅ Use caracteres especiais (!@#$%^&*)
- ❌ NÃO use: datas de nascimento, nomes, palavras comuns

### Exemplos de Senhas Fortes:
```
✅ Legare@2025!Secure#
✅ Essence$Strong99!
✅ Admin#Perfume2025@
```

### Gerenciamento de Credenciais:
- Use um gerenciador de senhas (1Password, LastPass, Bitwarden)
- Troque a senha a cada 3-6 meses
- Nunca compartilhe suas credenciais
- Use 2FA quando disponível (futura implementação)

---

## 🚨 SE ESQUECER A SENHA

**Método 1: Via Banco de Dados (Requer acesso técnico)**
```bash
# Conecte ao MongoDB
mongosh

# Use o banco de dados
use legare_essence

# Liste admins
db.admins.find({}, {email: 1, name: 1})

# Crie nova senha hash (use Python)
python3 -c "from passlib.context import CryptContext; pwd_context = CryptContext(schemes=['bcrypt'], deprecated='auto'); print(pwd_context.hash('NovaSenha123'))"

# Atualize a senha
db.admins.updateOne(
  { email: "seu-email@dominio.com" },
  { $set: { password: "HASH_GERADO_ACIMA" } }
)
```

**Método 2: Criar Novo Admin (Emergência)**
```bash
# Via API usando curl
curl -X POST http://localhost:8001/api/admin/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Novo Admin",
    "email": "novo-admin@dominio.com",
    "password": "SenhaTemporaria123"
  }'
```

---

## 🔍 VERIFICAÇÕES DE SEGURANÇA

### Produtos Inativos:
✅ **Confirmação:** Produtos com `active: false` **NÃO APARECEM** em:
- API pública `/api/products`
- Lista de produtos no frontend
- Resultados de busca
- Qualquer listagem pública

❌ **Aparecem apenas em:**
- Painel admin `/admin/products` (para gestão)

### Ordenação de Produtos:
✅ **Ordem de exibição pública:**
1. Produtos em **destaque** aparecem primeiro
2. Depois produtos por data de criação (mais recentes primeiro)
3. Apenas produtos **ativos** são exibidos

---

## 📊 LOGS E AUDITORIA

### Ações Registradas no Backend:
```
- Admin login: "Admin logged in: email"
- Produto criado: "Product created: name by admin"
- Produto atualizado: "Product updated: id by admin"
- Produto removido: "Product deleted: id by admin"
- Status alterado: "Product status toggled: id -> status by admin"
- Perfil atualizado: "Admin profile updated: email"
```

### Verificar Logs:
```bash
# Logs do backend
tail -f /var/log/supervisor/backend.out.log

# Filtrar por admin
grep "Admin" /var/log/supervisor/backend.out.log
```

---

## 🔄 BACKUP DE SEGURANÇA

### Backup do Banco de Dados:
```bash
# Exportar todos os dados
mongodump --db legare_essence --out /backup/$(date +%Y%m%d)

# Backup apenas de admins
mongoexport --db legare_essence --collection admins --out admins_backup.json
```

### Restaurar Backup:
```bash
mongorestore --db legare_essence /backup/20250121
```

---

## ⚡ MEDIDAS DE SEGURANÇA IMPLEMENTADAS

✅ **Autenticação:**
- JWT tokens com expiração (24 horas)
- Senhas criptografadas com bcrypt
- Proteção contra força bruta

✅ **Autorização:**
- Rotas admin protegidas
- Verificação de token em cada requisição
- Separação de rotas públicas/privadas

✅ **API:**
- CORS configurado
- Validação de dados (Pydantic)
- Tratamento de erros apropriado

✅ **Frontend:**
- Token armazenado localmente
- Logout automático em token inválido
- Rotas protegidas com ProtectedRoute

---

## 🔮 MELHORIAS FUTURAS

Recursos de segurança planejados:
- [ ] Autenticação de dois fatores (2FA)
- [ ] Recuperação de senha via email
- [ ] Limite de tentativas de login
- [ ] Registro de atividades detalhado
- [ ] Múltiplos níveis de acesso (super admin, editor)
- [ ] Sessões simultâneas controladas
- [ ] Notificações de login suspeito

---

## 📞 SUPORTE DE EMERGÊNCIA

Se encontrar problemas de segurança:
1. Documente o problema
2. Entre em contato imediatamente
3. Não compartilhe detalhes publicamente

**Contato:**
- Email: suporte@legareessence.com
- WhatsApp: +55 11 99999-9999

---

**⚠️ IMPORTANTE:**
- Altere as credenciais padrão IMEDIATAMENTE após a entrega
- Mantenha suas credenciais seguras
- Faça backups regulares do banco de dados
- Monitore logs de acesso periodicamente

**Última atualização:** Janeiro 2025 - v1.0.0
