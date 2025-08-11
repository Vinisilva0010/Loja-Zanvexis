# 🚀 Quick Start - Zanvexis Tech Store

## ⚡ Início Rápido (3 minutos)

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar desenvolvimento
npm run dev

# 3. Abrir no navegador
# http://localhost:3000 (ou porta que aparecer no terminal)
```

## 🎯 Login Demo
- **E-mail**: `demo@zanvexis.com`
- **Senha**: `demo123`

## ✅ Checklist de Funcionalidades

### Teste estas funcionalidades:
- [ ] 🏠 **Home**: Hero section + vitrine de produtos
- [ ] 🔍 **Busca**: Digite "iPhone" ou "MacBook" 
- [ ] 🏷️ **Filtros**: Teste categoria "smartphones"
- [ ] 🛒 **Carrinho**: Adicione produtos e altere quantidades
- [ ] 👤 **Login**: Use a conta demo acima
- [ ] 💳 **Checkout**: Complete uma compra simulada
- [ ] ❤️ **Favoritos**: Marque produtos como favoritos
- [ ] 📱 **Mobile**: Teste em diferentes tamanhos de tela

## 🚀 Deploy no Vercel

1. **Push para GitHub**
2. **Conecte no [Vercel](https://vercel.com)**
3. **Deploy automático** ✨

## 🐛 Resolução Rápida

### Erro de porta ocupada:
```bash
# O Next.js automaticamente tentará a próxima porta disponível
# Ou force uma porta específica:
npm run dev -- -p 3002
```

### Erro de cache:
```bash
rm -rf .next
npm run dev
```

### Erro de dependências:
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📂 Arquivos Importantes

- `app/page.tsx` - Página inicial
- `app/produto/[id]/page.tsx` - Detalhes do produto  
- `app/carrinho/page.tsx` - Carrinho de compras
- `app/checkout/page.tsx` - Finalização da compra
- `app/login/page.tsx` - Sistema de login
- `data/products.json` - Catálogo de produtos
- `contexts/AppContext.tsx` - Estado global

## 💡 Dicas

- **Hot Reload**: Mudanças são aplicadas automaticamente
- **TypeScript**: Use Ctrl+Space para autocomplete
- **TailwindCSS**: Classes personalizadas em `tailwind.config.ts`
- **Responsivo**: Teste com DevTools (F12 → Device Mode)

## 🎨 Tema Dark Futurista

- **Cores Neon**: Roxo, azul, verde
- **Animações**: Hover effects e transições suaves
- **Glassmorphism**: Efeitos de vidro e blur
- **Gradientes**: Destaques com cores vibrantes

---

**🎉 Pronto! Sua loja tech futurística está funcionando!**

