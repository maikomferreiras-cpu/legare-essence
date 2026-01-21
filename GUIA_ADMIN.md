# 📖 GUIA DO PAINEL ADMINISTRATIVO - LEGARE ESSENCE

## 🔐 Acesso ao Painel

### Login Inicial
1. Acesse: `http://seu-dominio.com/admin/login`
2. **Credenciais padrão:**
   - Email: `admin@legareessence.com`
   - Senha: `admin123`

⚠️ **IMPORTANTE:** Altere a senha padrão após o primeiro acesso para maior segurança.

---

## 📦 GERENCIAMENTO DE PRODUTOS

### ➕ Como Adicionar um Novo Produto

1. No dashboard, clique no botão **"Novo Produto"**
2. Preencha todos os campos obrigatórios (*):

#### Informações Básicas:
- **Nome do Perfume** *: Ex: "Oud Impérial"
- **Linha/Marca** *: Ex: "Essence Royale"
- **Descrição** *: Texto sofisticado descrevendo o perfume
- **Preço (R$)** *: Valor em reais (ex: 1200)
- **Volume (ml)** *: Quantidade em mililitros (ex: 100)

#### Notas Olfativas:
- **Notas de Topo** *: Ex: "Bergamota, Cardamomo, Rosa Damascena"
- **Notas de Coração** *: Ex: "Oud Cambojano, Jasmim Sambac, Incenso"
- **Notas de Fundo** *: Ex: "Âmbar Cinza, Almíscar Branco, Patchouli"

#### Características:
- **Fixação / Projeção** *: Ex: "Alta fixação, 8-12 horas, projeção moderada"
- **Ocasião** *: Ex: "Noite, Eventos Formais, Inverno"

#### Imagem:
- **URL da Imagem** *: Cole o link direto da imagem
  - A imagem será exibida como preview no formulário
  - Formato recomendado: JPG ou PNG
  - Proporção ideal: Retrato (3:4)

#### Opções:
- ✅ **Produto em Destaque**: Marca o produto com badge "DESTAQUE"
- ✅ **Produto Ativo**: Define se o produto aparece na loja pública

3. Clique em **"Salvar"**

---

### ✏️ Como Editar um Produto

1. Na lista de produtos, clique no ícone de **lápis (Editar)**
2. Modifique os campos desejados
3. Clique em **"Salvar"**

---

### 🔄 Como Ativar/Desativar um Produto

**Opção 1 - Via Toggle:**
1. Na lista, clique no ícone de **energia (Power)**
2. O status mudará automaticamente entre ATIVO/INATIVO
3. Produtos inativos não aparecem na loja pública

**Opção 2 - Via Edição:**
1. Edite o produto
2. Marque/desmarque "Produto Ativo"
3. Salve

---

### 🗑️ Como Remover um Produto

1. Na lista, clique no ícone de **lixeira (Trash)**
2. Confirme a exclusão na janela de confirmação
3. ⚠️ **ATENÇÃO:** Esta ação é permanente e não pode ser desfeita

---

## 📊 DASHBOARD

### Estatísticas Exibidas:
- **Total de Produtos**: Quantidade total cadastrada
- **Produtos Ativos**: Produtos visíveis na loja

### Lista de Produtos:
Visualize todos os produtos com:
- Imagem miniatura
- Nome e linha
- Preço
- Status (Ativo/Inativo)
- Ações rápidas

---

## 🖼️ DICAS PARA IMAGENS

### Como Obter URL de Imagem:

**Opção 1 - Upload em Serviço Gratuito:**
1. Use serviços como:
   - [Imgur](https://imgur.com/) (Recomendado)
   - [Cloudinary](https://cloudinary.com/)
   - [ImgBB](https://imgbb.com/)
2. Faça upload da imagem
3. Copie o "link direto" ou "direct link"
4. Cole no campo "URL da Imagem"

**Opção 2 - Google Drive:**
1. Faça upload no Google Drive
2. Clique com botão direito → "Obter link"
3. Altere "restricted" para "anyone with the link"
4. Use o link no painel

### Especificações Ideais:
- **Formato**: JPG ou PNG
- **Tamanho**: Máx 2MB
- **Dimensões**: 800x1000px (proporção 3:4)
- **Qualidade**: Alta resolução para telas Retina

---

## 🚀 ESTRUTURA PARA PAGAMENTO FUTURO

O sistema já está preparado para integração futura de pagamento:

### Funcionalidades Atuais:
✅ Carrinho de compras funcional
✅ Cálculo de total
✅ Sistema de quantidade
✅ Finalização via WhatsApp

### Pronto para Adicionar:
- Gateway de pagamento (Stripe, PayPal, Mercado Pago)
- Sistema de checkout
- Controle de estoque
- Gestão de pedidos
- Nota fiscal eletrônica

---

## ⚙️ INFORMAÇÕES TÉCNICAS

### Tecnologias:
- **Backend**: FastAPI + MongoDB
- **Frontend**: React
- **Autenticação**: JWT (JSON Web Tokens)

### Segurança:
- Todas as rotas admin requerem autenticação
- Token expira em 24 horas
- Senhas criptografadas com bcrypt

### Endpoints API Disponíveis:

**Autenticação:**
- `POST /api/admin/login` - Login
- `GET /api/admin/me` - Dados do usuário logado

**Produtos (Admin):**
- `GET /api/admin/products` - Listar todos
- `POST /api/admin/products` - Criar
- `PUT /api/admin/products/{id}` - Editar
- `PATCH /api/admin/products/{id}/toggle` - Ativar/Desativar
- `DELETE /api/admin/products/{id}` - Remover

**Produtos (Público):**
- `GET /api/products` - Listar ativos
- `GET /api/products/{id}` - Detalhes

---

## 🆘 SOLUÇÃO DE PROBLEMAS

### Não consigo fazer login:
1. Verifique se digitou o email e senha corretamente
2. Use as credenciais padrão: `admin@legareessence.com` / `admin123`
3. Limpe o cache do navegador
4. Tente em janela anônima

### Imagem não aparece:
1. Verifique se a URL está correta
2. Teste a URL no navegador (deve abrir a imagem)
3. Certifique-se que a imagem é pública
4. Use serviços confiáveis de hospedagem

### Produto não aparece na loja:
1. Verifique se está marcado como "Ativo"
2. Atualize a página da loja (F5)
3. Limpe o cache do navegador

### Fui deslogado automaticamente:
- Token expira após 24 horas de inatividade
- Faça login novamente

---

## 📞 SUPORTE

Para dúvidas técnicas ou problemas, entre em contato através de:
- Email: suporte@legareessence.com
- WhatsApp: +55 11 99999-9999

---

## 🔄 ATUALIZAÇÕES FUTURAS

Funcionalidades planejadas:
- [ ] Upload direto de imagens
- [ ] Editor de descrição rico (formatação)
- [ ] Gestão de estoque
- [ ] Histórico de vendas
- [ ] Relatórios e analytics
- [ ] Cupons de desconto
- [ ] Sistema de avaliações

---

**Desenvolvido com ❤️ para LEGARE ESSENCE**
*Versão 1.0.0 - Janeiro 2025*
