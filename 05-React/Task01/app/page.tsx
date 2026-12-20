import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { InfoCard } from "@/components/InfoCard";

export const metadata: Metadata = {
  title: "Início",
  description:
    "Visão geral sobre transpilação TypeScript para JavaScript, React puro com Vite (React DOM e React Router) e o framework Next.js.",
};

const TOPICS = [
  {
    tag: "Rota 1 • Compilação",
    title: "Transpilação de TS para JS",
    description:
      "Entenda por que navegadores executam apenas JavaScript, como tipos são removidos em tempo de compilação e o papel do tsc, SWC, esbuild e Babel.",
    items: [
      "Checagem de tipos vs geração de JavaScript",
      "Comparação prática de código TS → JS",
      "Configuração essencial no tsconfig.json",
    ],
    href: "/transpilacao",
    linkLabel: "Ver Transpilação TS → JS",
  },
  {
    tag: "Rota 2 • SPA",
    title: "React Puro em Vite",
    description:
      "Explore a anatomia de um projeto React criado com Vite, o funcionamento do React DOM e a arquitetura do React Router.",
    items: [
      "Estrutura de pastas e ponto de entrada (main.tsx)",
      "React DOM, createRoot e reconciliação",
      "React Router: versão v7, aplicação e fabricante",
    ],
    href: "/react-vite",
    linkLabel: "Ver React com Vite",
  },
  {
    tag: "Rota 3 • Full-stack Framework",
    title: "Framework Next.js",
    description:
      "Compare App Router e Pages Router, entenda por que o Next.js não usa Vite e veja na prática Server Components vs Client Components.",
    items: [
      "App Router (app/) vs Pages Router (pages/)",
      "Server Components por padrão vs 'use client'",
      "Demonstração interativa de Client Component",
    ],
    href: "/nextjs",
    linkLabel: "Ver Arquitetura Next.js",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <PageHero
        badge="Vem Ser 18 • React & Next.js"
        title="Do TypeScript ao Next.js: fundamentos modernos de Front-end"
        description="Um mini site construído com Next.js App Router, passagem tipada de Props, componente Link e Tailwind CSS para consolidar os pilares do ecossistema React."
      />

      <section aria-labelledby="temas-titulo" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="max-w-2xl">
          <h2 id="temas-titulo" className="text-2xl font-bold tracking-tight text-slate-950">
            Temas estudados
          </h2>
          <p className="mt-2 text-base text-slate-700">
            Navegue pelas rotas abaixo utilizando o componente{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm text-slate-900">
              Link
            </code>{" "}
            do Next.js para trocar de página sem recarregar o documento inteiro.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TOPICS.map((topic) => (
            <InfoCard
              key={topic.href}
              tag={topic.tag}
              title={topic.title}
              description={topic.description}
              items={topic.items}
              href={topic.href}
              linkLabel={topic.linkLabel}
            />
          ))}
        </div>
      </section>

      <section
        aria-labelledby="mapa-rotas-titulo"
        className="border-t border-slate-200 bg-slate-50 py-12"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 id="mapa-rotas-titulo" className="text-2xl font-bold tracking-tight text-slate-950">
            Estrutura deste projeto (App Router)
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-700">
            Cada rota vive em uma pasta dentro de{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-slate-900">
              app/
            </code>{" "}
            com seu respectivo{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-slate-900">
              page.tsx
            </code>
            , compartilhando o mesmo{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-slate-900">
              Header
            </code>{" "}
            e{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-slate-900">
              Footer
            </code>{" "}
            via{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-slate-900">
              app/layout.tsx
            </code>
            .
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <InfoCard
              tag="Rota /"
              title="app/page.tsx"
              description="Página inicial com visão geral e navegação para todos os temas."
            />
            <InfoCard
              tag="Rota /transpilacao"
              title="app/transpilacao/page.tsx"
              description="Processo de conversão de TypeScript para JavaScript executável."
            />
            <InfoCard
              tag="Rota /react-vite"
              title="app/react-vite/page.tsx"
              description="Anatomia do React puro em Vite, React DOM e React Router."
            />
            <InfoCard
              tag="Rota /nextjs"
              title="app/nextjs/page.tsx"
              description="App Router, Pages Router e Server vs Client Components."
            />
          </div>
        </div>
      </section>
    </>
  );
}
