# 🚀 Guia de Deploy - Consultoria PME Pro

## 📋 Pré-requisitos

- Node.js 18+ instalado
- Conta no Firebase
- Conta no GitHub
- Git instalado

---

## 🔥 Configuração do Firebase

### 1. Criar Projeto Firebase

1. Acesse [Firebase Console](https://console.firebase.google.com/)
2. Clique em "Adicionar projeto"
3. Nome: `consultoria-pme-pro`
4. Siga o assistente até concluir

### 2. Ativar Serviços

**Authentication:**
1. Menu lateral → Authentication
2. Clique em "Começar"
3. Ative "Email/Senha"

**Firestore Database:**
1. Menu lateral → Firestore Database
2. Clique em "Criar banco de dados"
3. Escolha "Modo de produção"
4. Selecione localização: `southamerica-east1` (São Paulo)

**Storage:**
1. Menu lateral → Storage
2. Clique em "Começar"
3. Aceite as regras padrão

**Hosting:**
1. Menu lateral → Hosting
2. Clique em "Começar"
3. Siga o assistente

### 3. Obter Credenciais

1. Ícone de engrenagem → Configurações do projeto
2. Role até "Seus aplicativos"
3. Clique no ícone `</>`  (Web)
4. Registre o app: `consultoria-pme-web`
5. Copie o objeto `firebaseConfig`

### 4. Configurar Credenciais no Código

Edite `src/services/firebase/config.ts`:

```typescript
const firebaseConfig = {
  apiKey: "SUA_API_KEY_AQUI",
  authDomain: "SEU_AUTH_DOMAIN_AQUI",
  projectId: "SEU_PROJECT_ID_AQUI",
  storageBucket: "SEU_STORAGE_BUCKET_AQUI",
  messagingSenderId: "SEU_MESSAGING_SENDER_ID_AQUI",
  appId: "SEU_APP_ID_AQUI"
};
```

### 5. Deploy das Regras Firestore

No Firebase Console:
1. Firestore Database → Regras
2. Cole o conteúdo de `firestore.rules`
3. Clique em "Publicar"

---

## 💻 Setup Local

```bash
# Clone o repositório (após push no GitHub)
git clone https://github.com/SEU_USUARIO/consultoria-pme-pro.git
cd consultoria-pme-pro

# Instale dependências
npm install --legacy-peer-deps

# Configure Firebase (já feito acima)
# Edite src/services/firebase/config.ts

# Rode localmente
npm run dev

# Acesse http://localhost:5173
```

---

## 🌐 Deploy no Firebase Hosting

### 1. Instalar Firebase CLI

```bash
npm install -g firebase-tools
```

### 2. Login no Firebase

```bash
firebase login
```

### 3. Inicializar Projeto

```bash
firebase init

# Selecione:
# - Hosting
# - Use existing project → consultoria-pme-pro
# - Public directory: dist
# - Single-page app: Yes
# - GitHub deploys: No (por enquanto)
```

### 4. Build e Deploy

```bash
# Build para produção
npm run build

# Deploy
firebase deploy --only hosting

# Sua URL: https://consultoria-pme-pro.web.app
```

---

## 🔗 Integração GitHub + Firebase

### 1. Criar Repositório GitHub

```bash
git init
git add .
git commit -m "Initial commit: Sistema completo"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/consultoria-pme-pro.git
git push -u origin main
```

### 2. Deploy Automático (Opcional)

No Firebase Console:
1. Hosting → Adicionar domínio personalizado
2. Ou configure GitHub Actions:

Crie `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Firebase Hosting

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install --legacy-peer-deps
      - run: npm run build
      - uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: '${{ secrets.GITHUB_TOKEN }}'
          firebaseServiceAccount: '${{ secrets.FIREBASE_SERVICE_ACCOUNT }}'
          channelId: live
          projectId: consultoria-pme-pro
```

---

## 👥 Criar Usuários de Teste

### Consultor:
1. Acesse a aplicação
2. Clique em "Criar Conta"
3. Email: `consultor@teste.com`
4. Senha: `senha123`
5. Perfil: **Consultor**

### Cliente:
1. No dashboard do consultor, adicione um cliente
2. Use o email do cliente para criar conta
3. Perfil: **Cliente**

---

## 🔧 Troubleshooting

**Erro: "Firebase not initialized"**
- Verifique se configurou `src/services/firebase/config.ts`

**Erro: "Permission denied"**
- Verifique se publicou as regras do Firestore

**Build falha:**
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
npm run build
```

**Deploy falha:**
```bash
firebase logout
firebase login
firebase deploy --only hosting
```

---

## 📊 Monitoramento

- **Analytics:** Firebase Console → Analytics
- **Erros:** Firebase Console → Crashlytics
- **Performance:** Firebase Console → Performance

---

## 🔐 Segurança

- ✅ Regras Firestore configuradas
- ✅ Autenticação obrigatória
- ✅ Dados isolados por consultor
- ✅ Cliente vê apenas seus dados

---

## 📝 Próximos Passos

1. Adicionar domínio customizado
2. Configurar SSL (automático no Firebase)
3. Adicionar Google Analytics
4. Implementar backup automático
5. Adicionar notificações por email

---

**Sistema pronto para produção! 🎉**
