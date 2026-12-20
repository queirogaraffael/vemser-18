import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { InfoCard } from "@/components/InfoCard";
import { ServerClientDemo } from "@/components/ServerClientDemo";

export const metadata: Metadata = {
  title: "Next.js",
  description:
    "Estrutura do framework Next.js: App Router vs Pages Router, Server Components vs Client Components e por que não usa Vite.",
};

const COMPARISON_ROWS = [
  {
    criterio: "Diretório das rotas",
    appRouter: "app/ (cada rota é uma pasta com page.tsx)",
    pagesRouter: "pages/ (cada arquivo .tsx vira uma rota)",
  },
  {
    criterio: "Padrão de componentes",
    appRouter: "React Server Components por padrão",
    pagesRouter: "Client Components por padrão",
  },
  {
    criterio: "Layouts compartilhados",
    appRouter: "Nativo e aninhável via layout.tsx",
    pagesRouter: "Manual via _app.tsx ou padrão getLayout",
  },
  {
    criterio: "Busca de dados (Data Fetching)",
    appRouter: "async/await direto no Server Component",
    pagesRouter: "getStaticProps / getServerSideProps",
  },
  {
    criterio: "Recomendação atual",
    appRouter: "Padrão recomendado para projetos novos",
    pagesRouter: "Mantido para projetos legados/existentes",
  },
] as const;

export default function NextjsPage() {
  return (
    <>
      <PageHero
        badge="Tema 3 • Framework React"
        title="Estrutura do Framework Next.js"
        description="Criado pela Vercel, o Next.js amplia o React com roteamento baseado em arquivos, renderização no servidor, otimização de imagens/fontes e bundler próprio (Turbopack/Webpack + SWC — sem Vite)."
      />

      <section aria-labelledby="routers-titulo" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 id="routers-titulo" className="text-2xl font-bold tracking-tight text-slate-950">
          App Router vs Pages Router
        </h2>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-700">
          O Next.js possui dois modelos de roteamento. Este projeto utiliza o{" "}
          <strong>App Router</strong> (<code>app/</code>), introduzido no Next.js 13 e consolidado
          como padrão oficial por suportar React Server Components, layouts aninhados e streaming.
        </p>

        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <caption className="sr-only">
              Comparação técnica entre App Router e Pages Router no Next.js
            </caption>
            <thead className="bg-slate-100 text-slate-900">
              <tr>
                <th scope="col" className="border-b border-slate-200 px-4 py-3 font-semibold">
                  Critério
                </th>
                <th scope="col" className="border-b border-slate-200 px-4 py-3 font-semibold">
                  App Router (app/)
                </th>
                <th scope="col" className="border-b border-slate-200 px-4 py-3 font-semibold">
                  Pages Router (pages/)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.criterio}>
                  <th scope="row" className="px-4 py-3 font-semibold text-slate-900">
                    {row.criterio}
                  </th>
                  <td className="px-4 py-3">{row.appRouter}</td>
                  <td className="px-4 py-3">{row.pagesRouter}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section
        aria-labelledby="server-client-titulo"
        className="border-t border-slate-200 bg-slate-50 py-12"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 id="server-client-titulo" className="text-2xl font-bold tracking-tight text-slate-950">
            Server Component vs Client Component
          </h2>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-700">
            No App Router, todo componente é um <strong>Server Component</strong> até que você
            adicione a diretiva{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono text-sm text-slate-900">
              &apos;use client&apos;
            </code>{" "}
            no topo do arquivo. A boa prática é manter páginas e layouts no servidor e isolar o{" "}
            <code>&apos;use client&apos;</code> apenas nos blocos interativos.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <InfoCard
              tag="Padrão no App Router"
              title="Server Component"
              description="Executado exclusivamente no servidor. Envia HTML pronto ao navegador sem incluir o código do componente no bundle JS do cliente."
              items={[
                "Ideal para buscar dados (banco, APIs privadas, variáveis de ambiente)",
                "Menor JavaScript enviado ao navegador e melhor SEO",
                "Não pode usar hooks de estado/efeito (useState, useEffect) nem eventos de clique",
              ]}
            />

            <InfoCard
              tag="Diretiva 'use client'"
              title="Client Component"
              description="Hidratado e executado no navegador do usuário, permitindo interatividade completa com a interface."
              items={[
                "Necessário para useState, useEffect, usePathname e eventos (onClick, onChange)",
                "Tem acesso às APIs do navegador (window, document, localStorage)",
                "Pode receber dados prontos via props vindas de um Server Component pai",
              ]}
            />
          </div>

          <div className="mt-8">
            <ServerClientDemo serverLabel="Renderizado em app/nextjs/page.tsx" />
          </div>
        </div>
      </section>
    </>
  );
}
