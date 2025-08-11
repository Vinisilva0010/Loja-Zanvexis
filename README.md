# 🚀 Zanvexis Tech Store

Uma loja online moderna e futurista focada em produtos de tecnologia, construída com Next.js 14, TypeScript e TailwindCSS.

![Zanvexis Tech Store](https://via.placeholder.com/1200x600/0a0a0a/a855f7?text=Zanvexis+Tech+Store)

## ✨ Características

### 🎨 Design Futurista
- **Tema Dark**: Interface moderna com fundo escuro
- **Cores Neon**: Paleta inspirada em roxo, azul e verde neon
- **Animações Suaves**: Transições e efeitos hover elegantes
- **Glassmorphism**: Efeitos de vidro e blur para modernidade
- **Responsivo**: Design mobile-first totalmente adaptado

### 🛍️ Funcionalidades da Loja
- **Vitrine de Produtos**: Catálogo completo de gadgets e tecnologia
- **Filtros Avançados**: Por categoria, preço, avaliação e disponibilidade
- **Busca Inteligente**: Sistema de busca em tempo real
- **Carrinho Funcional**: Adicionar, remover e alterar quantidades
- **Checkout Simulado**: Processo completo de finalização (mock)
- **Sistema de Favoritos**: Salvar produtos preferidos
- **Avaliações**: Sistema de estrelas e reviews

### 🔧 Tecnologias Utilizadas
- **Frontend**: Next.js 14 (App Router), TypeScript, React 18
- **Styling**: TailwindCSS com tema customizado
- **Ícones**: Lucide React
- **Estado Global**: Context API + useReducer
- **Persistência**: LocalStorage para carrinho e usuário
- **Responsividade**: Mobile-first design

### 🏪 Produtos Disponíveis
- **Smartphones**: iPhone 15 Pro Max, Samsung Galaxy S24 Ultra
- **Laptops**: MacBook Pro M3, Dell XPS 13 Plus
- **Gaming**: PlayStation 5, Steam Deck OLED
- **Áudio**: AirPods Pro 2, Sony WH-1000XM5
- **Tablets**: iPad Air M2, Microsoft Surface Pro 9
- **Hardware**: NVIDIA RTX 4090
- **Wearables**: Apple Watch Series 9

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ instalado
- npm ou yarn

### Instalação

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/zanvexis-tech-store.git
cd zanvexis-tech-store
```

2. **Instale as dependências**
```bash
npm install
# ou
yarn install
```

3. **Execute o servidor de desenvolvimento**
```bash
npm run dev
# ou
yarn dev
```

4. **Abra no navegador**
```
http://localhost:3000
```

### Build para Produção

```bash
npm run build
npm start
```

## 📱 Deploy no Vercel

1. **Conecte seu repositório no Vercel**
2. **Configure as variáveis de ambiente (se houver)**
3. **Deploy automático**: O Vercel detectará Next.js automaticamente

## 🎯 Funcionalidades Implementadas

### ✅ Páginas Principais
- [x] **Home**: Vitrine com hero section e grid de produtos
- [x] **Produto**: Página detalhada com especificações e galeria
- [x] **Carrinho**: Gerenciamento completo de itens
- [x] **Checkout**: Processo de finalização em 3 etapas
- [x] **Login**: Sistema de autenticação mock

### ✅ Componentes
- [x] **Header**: Navegação, busca e ícones de carrinho/usuário
- [x] **Footer**: Links, contato e informações da empresa
- [x] **ProductCard**: Card responsivo com animações
- [x] **CartItem**: Item do carrinho com controles
- [x] **UI Components**: Button, Input, Card, Badge, Loading

### ✅ Estado Global
- [x] **Context API**: Gerenciamento de carrinho e usuário
- [x] **LocalStorage**: Persistência de dados
- [x] **TypeScript**: Tipagem completa

### ✅ Features Especiais
- [x] **Filtros**: Categoria, preço, avaliação, estoque
- [x] **Busca**: Busca em tempo real por produtos
- [x] **Favoritos**: Sistema de lista de desejos
- [x] **Mock Data**: Catálogo completo de produtos tech
- [x] **Responsividade**: Mobile, tablet e desktop

## 🎨 Paleta de Cores

```css
/* Cores Neon */
--neon-purple: #a855f7
--neon-blue: #3b82f6
--neon-green: #10b981
--neon-cyan: #06b6d4
--neon-pink: #ec4899

/* Dark Theme */
--dark-bg: #0a0a0a
--dark-card: #111111
--dark-border: #1a1a1a
--dark-text: #e5e5e5
--dark-muted: #6b7280
```

## 📂 Estrutura do Projeto

```
zanvexis-tech-store/
├── app/                    # App Router (Next.js 14)
│   ├── carrinho/          # Página do carrinho
│   ├── checkout/          # Página de checkout
│   ├── login/             # Página de login
│   ├── produto/[id]/      # Página dinâmica do produto
│   ├── globals.css        # Estilos globais
│   ├── layout.tsx         # Layout raiz
│   └── page.tsx           # Página home
├── components/            # Componentes React
│   ├── ui/               # Componentes base (Button, Input, etc)
│   ├── Header.tsx        # Cabeçalho
│   ├── Footer.tsx        # Rodapé
│   ├── ProductCard.tsx   # Card do produto
│   └── ...
├── contexts/             # Context API
│   └── AppContext.tsx    # Estado global
├── data/                 # Dados mock
│   └── products.json     # Catálogo de produtos
├── types/                # Definições TypeScript
│   └── index.ts          # Interfaces e tipos
├── utils/                # Utilitários
│   └── index.ts          # Funções auxiliares
└── ...
```

## 🔧 Configuração do TailwindCSS

O projeto usa uma configuração customizada do TailwindCSS com:
- **Cores neon personalizadas**
- **Animações cyberpunk**
- **Efeitos de glassmorphism**
- **Grid patterns futuristas**
- **Gradientes neon**

## 💡 Destaques Técnicos

### Performance
- **Next.js 14 App Router** para melhor performance
- **Componentes otimizados** com React.memo quando necessário
- **Imagens otimizadas** com next/image
- **CSS-in-JS** com TailwindCSS para bundle menor

### UX/UI
- **Animações suaves** em hover e transições
- **Loading states** em todas as operações assíncronas
- **Feedback visual** para ações do usuário
- **Design consistente** em todos os componentes

### Funcionalidades
- **Carrinho persistente** no localStorage
- **Busca em tempo real** sem backend
- **Filtros combinados** para melhor experiência
- **Mock completo** para demonstração

## 🎮 Como Testar

### Login Demo
- **E-mail**: demo@zanvexis.com
- **Senha**: demo123

### Fluxo Completo
1. Acesse a home e explore os produtos
2. Use os filtros para encontrar produtos específicos
3. Adicione produtos ao carrinho
4. Faça login com a conta demo
5. Finalize uma compra no checkout
6. Teste a responsividade em diferentes dispositivos

## 📄 Licença

Este projeto é open source e está disponível sob a [MIT License](LICENSE).

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir novas features
- Criar pull requests
- Melhorar a documentação

## 📞 Contato

- **Website**: [zanvexis-tech.vercel.app](https://zanvexis-tech.vercel.app)
- **E-mail**: contato@zanvexis.com
- **GitHub**: [github.com/zanvexis](https://github.com/zanvexis)

---

**🚀 Developed with ❤️ using Next.js, TypeScript & TailwindCSS**

