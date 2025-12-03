# ⚡ Quick Start - Consultoria PME Pro

## 🎯 Sistema Completo Entregue

**Perfis Implementados:**
- ✅ **Consultor (Gerenciador)**: CRUD clientes, questionário avaliação, entrada dados financeiros
- ✅ **Cliente (Visualizador)**: Dashboard com 15+ indicadores, gráficos, insights automáticos

**Funcionalidades:**
- ✅ Autenticação Firebase
- ✅ Questionário 7 dimensões (Likert 0-4)
- ✅ Classificação automática (Níveis 1/2/3)
- ✅ Cálculo 15+ indicadores (ROE, ROA, EBITDA, Liquidez, PMRV, PMPF, etc.)
- ✅ Gráficos interativos (Recharts)
- ✅ Insights automáticos
- ✅ Design responsivo (Tailwind CSS)
- ✅ TypeScript + React 18

---

## 🚀 Deploy em 5 Passos

### 1. Extrair ZIP
```bash
unzip Consultoria_PME_Pro_GitHub_Final.zip
cd consultoria-pme-final
```

### 2. Instalar Dependências
```bash
npm install --legacy-peer-deps
```

### 3. Configurar Firebase
1. Crie projeto em [Firebase Console](https://console.firebase.google.com/)
2. Ative: Authentication (Email/Senha), Firestore, Storage, Hosting
3. Copie credenciais
4. Cole em `src/services/firebase/config.ts`

### 4. Testar Localmente
```bash
npm run dev
# Acesse http://localhost:5173
```

### 5. Deploy
```bash
npm run build
firebase login
firebase init hosting
firebase deploy
```

**Pronto! URL pública gerada.**

---

## 📊 Estrutura do Projeto

```
consultoria-pme-final/
├── src/
│   ├── pages/
│   │   ├── consultant/Dashboard.tsx  ← Painel Consultor
│   │   ├── client/Dashboard.tsx      ← Painel Cliente
│   │   └── Login.tsx                 ← Autenticação
│   ├── hooks/useAuth.ts              ← Hook autenticação
│   ├── services/firebase/config.ts   ← ⚠️ CONFIGURAR AQUI
│   ├── types/index.ts                ← Tipos TypeScript
│   ├── utils/
│   │   ├── calculations.ts           ← Fórmulas KPIs
│   │   ├── formatters.ts             ← Formatação
│   │   └── constants.ts              ← Constantes
│   ├── App.tsx                       ← Rotas
│   └── main.tsx                      ← Entry point
├── package.json                      ← Dependências
├── firestore.rules                   ← Regras segurança
└── DEPLOY_GUIDE.md                   ← Guia completo
```

---

## 👥 Criar Usuários

**Consultor:**
1. Tela login → Criar Conta
2. Email: `consultor@empresa.com`
3. Senha: `senha123`
4. Perfil: **Consultor**

**Cliente:**
1. Consultor adiciona cliente no sistema
2. Cliente cria conta com email cadastrado
3. Perfil: **Cliente**

---

## 🔗 GitHub Integration

```bash
# Inicializar Git
git init
git add .
git commit -m "Sistema completo Consultoria PME Pro"

# Criar repositório no GitHub
# Depois:
git remote add origin https://github.com/SEU_USUARIO/consultoria-pme-pro.git
git push -u origin main
```

**Manus + Firebase podem conectar ao mesmo repositório para modificações!**

---

## 📋 Checklist Pré-Deploy

- [ ] Firebase projeto criado
- [ ] Authentication ativado
- [ ] Firestore criado
- [ ] Credenciais configuradas em `config.ts`
- [ ] Regras Firestore publicadas
- [ ] `npm install` executado
- [ ] `npm run dev` funcionando localmente
- [ ] Usuário consultor criado e testado
- [ ] Cliente adicionado e testado

---

## 🎓 Fluxo de Uso

1. **Consultor** faz login
2. **Consultor** adiciona novo cliente (CRUD)
3. **Consultor** aplica questionário de avaliação (7 dimensões)
4. Sistema classifica automaticamente (Nível 1/2/3)
5. **Consultor** insere dados financeiros do cliente
6. Sistema calcula 15+ indicadores automaticamente
7. **Cliente** faz login e vê dashboard personalizado
8. **Cliente** visualiza indicadores, gráficos e insights

---

## 📞 Suporte

Documentação completa: `DEPLOY_GUIDE.md`

**Tudo 100% funcional e pronto para produção! 🎉**
