import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { InfoCard } from "@/components/InfoCard";
import { CodeComparison } from "@/components/CodeComparison";

export const metadata: Metadata = {
  title: "Transpilação TS para JS",
  description:
    "Como funciona a transpilação de TypeScript para JavaScript, ferramentas como tsc, SWC, esbuild e Babel, e exemplo prático antes e depois.",
};

const TS_EXAMPLE = `interface ProdutoProps {
  nome: string;
  preco: number;
  desconto?: number;
}

function calcularTotal({ preco, desconto = 0 }: ProdutoProps): number {
  return preco - desconto;
}

const total = calcularTotal({ nome: "Teclado", preco: 250, desconto: 30 });`;

const JS_EXAMPLE = `function calcularTotal({ preco, desconto = 0 }) {
  return preco - desconto;
}

const total = calcularTotal({ nome: "Teclado", preco: 250, desconto: 30 });`;

export default function TranspilacaoPage() {
  return (
    <>
      <PageHero
        badge="Tema 1 • Compilação & Tipos"
        title="Transpilação do TypeScript para o JavaScript"
        description="Navegadores e engines como o V8 executam JavaScript — não TypeScript. Transpilar é traduzir código TS (com tipagem estática e sintaxe moderna) em JS válido e compatível."
      />

      <section aria-labelledby="como-funciona" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 id="como-funciona" className="text-2xl font-bold tracking-tight text-slate-950">
          O que acontece na prática?
        </h2>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-700">
          Diferente de linguagens compiladas para código de máquina (como C++ ou Rust), o TypeScript
          passa por <strong>transpilação</strong> (código-fonte para código-fonte). Durante o
          processo, todas as anotações de tipo (<code>interface</code>, <code>type</code>,{" "}
          <code>: string</code>) são <strong>apagadas</strong> (<em>type erasure</em>) e recursos
          mais novos podem ser convertidos para versões alvo definidas no{" "}
          <code>tsconfig.json</code> (como <code>ES2017</code> ou <code>ES2020</code>).
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <InfoCard
            tag="Oficial"
            title="tsc (TypeScript Compiler)"
            description="Compilador oficial da Microsoft. Faz a checagem completa de tipos (type-checking) e pode emitir arquivos .js e .d.ts."
            items={[
              "Detecta erros de contrato antes da execução",
              "Usa as regras de strict, target e module do tsconfig.json",
              "Em projetos Next/Vite costuma rodar com --noEmit apenas para validar tipos",
            ]}
          />
          <InfoCard
            tag="Velocidade no Next.js"
            title="SWC (Speedy Web Compiler)"
            description="Transpilador escrito em Rust usado nativamente pelo Next.js. Remove tipos e transforma JSX em JavaScript muito mais rápido que o Babel."
            items={[
              "Focado em performance de build e Hot Reload",
              "Não faz type-checking (complementado pelo tsc)",
              "Substitui o Babel na maioria dos projetos Next modernos",
            ]}
          />
          <InfoCard
            tag="Velocidade no Vite"
            title="esbuild & Babel"
            description="O esbuild (em Go) transpila TS/JSX instantaneamente no servidor de desenvolvimento do Vite; o Babel segue como referência para plugins customizados."
            items={[
              "esbuild: transpilação ultrarrápida arquivo por arquivo",
              "Babel: ecossistema maduro de transformações sintáticas",
              "Ambos transformam JSX (<Header />) em chamadas JS (jsx(Header))",
            ]}
          />
        </div>
      </section>

      <section
        aria-labelledby="comparacao-codigo"
        className="border-t border-slate-200 bg-slate-50 py-12"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 id="comparacao-codigo" className="text-2xl font-bold tracking-tight text-slate-950">
            Antes e depois da transpilação
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-700">
            Repare como a interface e os tipos somem completamente no JavaScript gerado — eles
            existem para dar segurança em tempo de desenvolvimento, com <strong>zero custo</strong>{" "}
            de tamanho no bundle final.
          </p>

          <div className="mt-6">
            <CodeComparison
              leftTitle="Código escrito pelo dev"
              leftBadge="produto.ts"
              leftCode={TS_EXAMPLE}
              rightTitle="Saída executada pelo navegador"
              rightBadge="produto.js"
              rightCode={JS_EXAMPLE}
            />
          </div>
        </div>
      </section>
    </>
  );
}
