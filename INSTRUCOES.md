# 🚀 Portfólio React - Instruções de Uso

## ⚠️ IMPORTANTE - Primeira Execução

Se você receber o erro `'vite' não é reconhecido como um comando interno`, siga estes passos:

### Opção 1: Usar PNPM (Recomendado)
```bash
cd claudia-portfolio-react
pnpm install
pnpm run dev
```

### Opção 2: Usar NPM
```bash
cd claudia-portfolio-react
npm install
npm run dev
```

### Opção 3: Usar Yarn
```bash
cd claudia-portfolio-react
yarn install
yarn dev
```

## 📋 Estrutura do Projeto

```
claudia-portfolio-react/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.tsx          # Navegação
│   │   │   ├── AboutSection.tsx    # Seção Sobre Mim
│   │   │   ├── ProjectsSection.tsx # Seção de Projetos
│   │   │   ├── ProjectCard.tsx     # Card de Projeto
│   │   │   └── Footer.tsx          # Rodapé
│   │   ├── data/
│   │   │   └── projects.ts         # Array de projetos
│   │   ├── pages/
│   │   │   └── Home.tsx            # Página principal
│   │   └── index.css               # Estilos globais
│   └── index.html
├── package.json
└── pnpm-lock.yaml
```

## 🛠️ Comandos Disponíveis

```bash
# Iniciar servidor de desenvolvimento
pnpm run dev

# Build para produção
pnpm run build

# Preview do build
pnpm run preview

# Verificar tipos TypeScript
pnpm run check

# Formatar código
pnpm run format
```

## 📝 Personalizando o Portfólio

### 1. Adicionar sua foto
Edite `client/src/components/AboutSection.tsx` e substitua:
```tsx
src="https://via.placeholder.com/300x300?text=Claudia+Amorim"
```
pela URL da sua foto.

### 2. Atualizar projetos
Edite `client/src/data/projects.ts` e modifique o array `projetos`:
```typescript
export const projetos: Project[] = [
  {
    id: 1,
    titulo: "Seu Projeto",
    descricao: "Descrição do projeto",
    tecnologias: ["Tech1", "Tech2"],
    link: "https://seu-link.com"
  },
  // ... mais projetos
];
```

### 3. Mudar cores e estilos
Edite `client/src/index.css` para alterar a paleta de cores.

## 🌐 Publicando no GitHub e Vercel

### 1. Criar repositório no GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/seu-usuario/claudia-portfolio-react.git
git push -u origin main
```

### 2. Deploy na Vercel
1. Acesse https://vercel.com
2. Clique em "New Project"
3. Selecione seu repositório do GitHub
4. Clique em "Deploy"

Pronto! Seu portfólio estará online em poucos minutos! 🎉

## 📚 Tecnologias Utilizadas

- **React 19** - Framework UI
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **TypeScript** - Type safety
- **Wouter** - Client-side routing

## 💡 Dicas

- O servidor roda em `http://localhost:5173` por padrão
- Use `pnpm` em vez de `npm` para instalação mais rápida
- Todos os componentes estão em `client/src/components/`
- Os dados dos projetos estão centralizados em `client/src/data/projects.ts`

Bom desenvolvimento! 🚀
