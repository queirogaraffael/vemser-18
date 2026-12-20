# Guia React & Next — Task 01 (`05-React/Task01`)

Mini site educacional desenvolvido em **Next.js (App Router) + React + TypeScript + Tailwind CSS**, seguindo como base o projeto de referência `ExNext/next-app-react`.

## Temas abordados nas 4 rotas

- **`/` (`app/page.tsx`)** — Visão geral da arquitetura e mapa de rotas com cards clicáveis (`next/link`).
- **`/transpilacao` (`app/transpilacao/page.tsx`)** — Transpilação de TypeScript para JavaScript (`tsc`, SWC, esbuild, Babel) com exemplo comparativo TS → JS.
- **`/react-vite` (`app/react-vite/page.tsx`)** — Estrutura de projeto React puro em Vite, **React DOM** e **React Router** (versão v7, aplicação em SPAs e fabricante Remix Software / Shopify).
- **`/nextjs` (`app/nextjs/page.tsx`)** — Estrutura do Next.js: **App Router** vs **Pages Router**, **Server Components** vs **Client Components** (com demonstração interativa) e comparação com Vite.

## Requisitos atendidos

- **App Router** com 4 rotas em pastas dedicadas (`app/`).
- **Componentes reutilizáveis com passagem tipada de Props:** `Header`, `Footer`, `NavBar`, `NavButton`, `PageHero`, `InfoCard`, `CodeComparison` e `ServerClientDemo`.
- **Componente `Link` (`next/link`)** em toda a navegação interna, com destaque de rota ativa (`aria-current="page"`).
- **Estilização em Tailwind CSS v4**, responsivo e com boas práticas de acessibilidade (skip link, 1 `<h1>` por rota, alvos ≥ 44px e `prefers-reduced-motion`).

## Como executar

```bash
cd 05-React/Task01
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Scripts de validação

```bash
npx tsc --noEmit
npm run lint
npm run build
```
