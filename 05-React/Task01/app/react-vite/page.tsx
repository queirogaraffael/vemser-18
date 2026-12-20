import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { InfoCard } from "@/components/InfoCard";

export const metadata: Metadata = {
  title: "React com Vite",
  description:
    "Estrutura de um projeto React puro em Vite, funcionamento do React DOM e detalhes do React Router (versão, aplicação e fabricante).",
};

const VITE_TREE = `meu-projeto/
├── index.html          # Único arquivo HTML (contém <div id="root">)
├── package.json        # Dependências: react, react-dom, vite, react-router
├── vite.config.ts      # Configuração do servidor dev (esbuild) e build (Rollup)
├── tsconfig.json       # Configuração do TypeScript
└── src/
    ├── main.tsx        # Ponto de entrada: createRoot() do React DOM
    ├── App.tsx         # Componente raiz e definição das rotas
    ├── index.css       # Estilos globais
    └── components/     # Componentes reutilizáveis`;

export default function ReactVitePage() {
  return (
    <>
      <PageHero
        badge="Tema 2 • SPA (Single Page Application)"
        title="Estrutura do React Puro em Vite"
        description="No React puro com Vite, toda a aplicação roda no navegador a partir de um único index.html. O React cuida da interface, o React DOM conecta ao navegador e o React Router gerencia as rotas."
      />

      <section aria-labelledby="estrutura-vite" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <h2 id="estrutura-vite" className="text-2xl font-bold tracking-tight text-slate-950">
              Anatomia de um projeto Vite + React
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-700">
              O <strong>Vite</strong> é uma ferramenta de build e servidor de desenvolvimento
              criada por Evan You. Em desenvolvimento, serve módulos ES nativos com transpilação via{" "}
              <code>esbuild</code> (inicialização quase instantânea); em produção, empacota e
              otimiza os arquivos com <code>Rollup</code>.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-700">
              Diferente de um framework full-stack, o React puro no Vite é focado em{" "}
              <strong>Client-Side Rendering (CSR)</strong>: o servidor entrega um{" "}
              <code>index.html</code> mínimo com <code>&lt;div id=&quot;root&quot;&gt;</code> e o
              JavaScript monta toda a interface no navegador.
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950 text-slate-100 lg:col-span-6">
            <div className="border-b border-slate-800 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white">
              Estrutura típica de pastas (Vite)
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:text-sm">
              <code>{VITE_TREE}</code>
            </pre>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="react-dom-router"
        className="border-t border-slate-200 bg-slate-50 py-12"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 id="react-dom-router" className="text-2xl font-bold tracking-tight text-slate-950">
            React DOM e React Router
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-700">
            Enquanto o pacote <code>react</code> define componentes, estado e hooks, dois pacotes
            são essenciais para levar essa aplicação ao navegador com múltiplas telas.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <InfoCard
              tag="Renderização no Navegador"
              title="React DOM (react-dom)"
              description="É a ponte entre a biblioteca React (que descreve a UI em memória) e o DOM real do navegador."
              items={[
                "Ponto de entrada: createRoot(document.getElementById('root')!).render(<App />)",
                "Reconciliação: compara a árvore virtual anterior com a nova e atualiza no DOM apenas o que mudou",
                "Separação de plataforma: permite que o mesmo React exista no navegador (react-dom) e no mobile (React Native)",
              ]}
            />

            <InfoCard
              tag="Roteamento SPA"
              title="React Router"
              description="Biblioteca padrão de roteamento para aplicações React fora de frameworks como o Next.js."
              items={[
                "Versão atual: v7 (unificou o pacote principal como 'react-router', evoluindo a série v6)",
                "Fabricante / Mantenedor: Remix Software (adquirida pela Shopify), criada originalmente por Ryan Florence e Michael Jackson (React Training)",
                "Aplicação: navegação client-side sem recarregar a página (<BrowserRouter>, <Routes>, <Route>, <Link>), parâmetros dinâmicos, rotas aninhadas e carregamento de dados (loaders/actions)",
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
