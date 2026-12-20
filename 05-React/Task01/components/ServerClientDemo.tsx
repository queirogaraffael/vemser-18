"use client";

import { useState } from "react";

interface ServerClientDemoProps {
  readonly serverLabel: string;
}

export function ServerClientDemo({ serverLabel }: ServerClientDemoProps) {
  const [clicks, setClicks] = useState(0);

  return (
    <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-md bg-emerald-700 px-2.5 py-1 font-mono text-xs font-semibold text-white">
          &apos;use client&apos;
        </span>
        <span className="text-xs font-medium text-slate-700">
          Prop recebida do Server Component: <strong>{serverLabel}</strong>
        </span>
      </div>

      <h3 className="mt-3 text-lg font-bold text-slate-900">
        Demonstração prática de Client Component
      </h3>
      <p className="mt-1 text-sm text-slate-700">
        Esta página inteira é um <strong>Server Component</strong>, mas apenas este bloco usa{" "}
        <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-slate-900">
          &apos;use client&apos;
        </code>{" "}
        para manter estado com{" "}
        <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-slate-900">
          useState
        </code>{" "}
        e responder a cliques no navegador.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setClicks((prev) => prev + 1)}
          className="inline-flex min-h-[44px] items-center rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
        >
          Interagir no cliente ({clicks})
        </button>

        {clicks > 0 ? (
          <button
            type="button"
            onClick={() => setClicks(0)}
            className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            Zerar
          </button>
        ) : null}
      </div>
    </div>
  );
}
