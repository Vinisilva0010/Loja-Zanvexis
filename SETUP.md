# 🚀 Setup da Zanvexis Tech Store

Guia rápido para configurar e executar a aplicação localmente.

## ✅ Pré-requisitos

- **Node.js 18+** (recomendado: versão LTS)
- **npm** ou **yarn** ou **pnpm**
- **Git** (para clonar o repositório)

## 📥 Instalação

### 1. Clone o Repositório

```bash
git clone https://github.com/seu-usuario/zanvexis-tech-store.git
cd zanvexis-tech-store
```

### 2. Instale as Dependências

```bash
npm install
# ou
yarn install
# ou
pnpm install
```

### 3. Execute o Servidor de Desenvolvimento

```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
```

### 4. Acesse a Aplicação

Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 🎯 Comandos Disponíveis

```bash
# Desenvolvimento
npm run dev          # Inicia servidor de desenvolvimento
npm run build        # Gera build de produção
npm run start        # Inicia servidor de produção
npm run lint         # Executa linter (ESLint)
```

## 🔧 Configuração Opcional

### Variáveis de Ambiente

Crie um arquivo `.env.local` (opcional):

```env
NEXT_PUBLIC_APP_NAME="Zanvexis Tech Store"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## 📦 Deploy

### Vercel (Recomendado)

1. Conecte seu repositório no [Vercel](https://vercel.com)
2. Configure o projeto (Next.js será detectado automaticamente)
3. Deploy automático a cada push

### Netlify

1. Build command: `npm run build`
2. Publish directory: `out`
3. Configure `next.config.js` para static export se necessário

### Outros Hosts

Para hosts que suportam Node.js:

```bash
npm run build
npm start
```

## 🐛 Troubleshooting

### Problema: Erro de dependências
**Solução**: Limpe o cache e reinstale
```bash
rm -rf node_modules package-lock.json
npm install
```

### Problema: Porta 3000 ocupada
**Solução**: Use outra porta
```bash
npm run dev -- -p 3001
```

### Problema: Erro de build
**Solução**: Verifique as tipagens TypeScript
```bash
npm run lint
npx tsc --noEmit
```

## 📱 Testando a Aplicação

### Login Demo
- **E-mail**: demo@zanvexis.com
- **Senha**: demo123

### Fluxo de Teste
1. ✅ Navegue pelos produtos na home
2. ✅ Use os filtros e busca
3. ✅ Adicione produtos ao carrinho
4. ✅ Faça login com conta demo
5. ✅ Complete um checkout
6. ✅ Teste em mobile

## 🔍 Estrutura do Projeto

```
zanvexis-tech-store/
├── app/                 # Next.js 14 App Router
├── components/          # Componentes React
├── contexts/           # Context API
├── data/               # Dados mock (JSON)
├── types/              # Tipos TypeScript
├── utils/              # Funções utilitárias
├── public/             # Assets estáticos
└── ...
```

## 💡 Dicas de Desenvolvimento

### Hot Reload
O Next.js possui hot reload automático. Mudanças nos arquivos atualizam a página automaticamente.

### TypeScript
Todos os tipos estão definidos em `types/index.ts`. Use `Ctrl+Space` no VS Code para autocomplete.

### TailwindCSS
Classes personalizadas estão em `tailwind.config.ts`. Use a extensão TailwindCSS IntelliSense.

### Estado Global
O estado da aplicação está em `contexts/AppContext.tsx` usando Context API + useReducer.

## 🚀 Performance

### Build Otimizado
```bash
npm run build
npm run start
```

### Análise do Bundle
```bash
npm install -g @next/bundle-analyzer
ANALYZE=true npm run build
```

## 📞 Suporte

- **GitHub Issues**: [Link do repositório]/issues
- **Documentação**: README.md
- **E-mail**: contato@zanvexis.com

---

**Happy coding! 🎉**

