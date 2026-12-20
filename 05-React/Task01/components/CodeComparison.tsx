export interface CodeComparisonProps {
  readonly leftTitle: string;
  readonly leftBadge: string;
  readonly leftCode: string;
  readonly rightTitle: string;
  readonly rightBadge: string;
  readonly rightCode: string;
}

export function CodeComparison({
  leftTitle,
  leftBadge,
  leftCode,
  rightTitle,
  rightBadge,
  rightCode,
}: CodeComparisonProps) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950 text-slate-100">
        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-4 py-2.5">
          <span className="text-sm font-semibold text-white">{leftTitle}</span>
          <span className="rounded bg-emerald-900/70 px-2 py-0.5 font-mono text-xs text-emerald-200">
            {leftBadge}
          </span>
        </div>
        <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:text-sm">
          <code>{leftCode}</code>
        </pre>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950 text-slate-100">
        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-4 py-2.5">
          <span className="text-sm font-semibold text-white">{rightTitle}</span>
          <span className="rounded bg-amber-900/70 px-2 py-0.5 font-mono text-xs text-amber-200">
            {rightBadge}
          </span>
        </div>
        <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:text-sm">
          <code>{rightCode}</code>
        </pre>
      </div>
    </div>
  );
}
