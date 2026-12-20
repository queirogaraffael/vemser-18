import Link from "next/link";

export interface InfoCardProps {
  readonly title: string;
  readonly description: string;
  readonly tag?: string;
  readonly items?: readonly string[];
  readonly href?: string;
  readonly linkLabel?: string;
}

export function InfoCard({
  title,
  description,
  tag,
  items,
  href,
  linkLabel = "Explorar conteúdo",
}: InfoCardProps) {
  return (
    <article className="flex h-full min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-colors hover:border-emerald-300">
      {tag ? (
        <span className="mb-3 inline-flex w-fit rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-900">
          {tag}
        </span>
      ) : null}

      <h3 className="wrap-anywhere text-lg font-bold text-slate-900 sm:text-xl">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-700">{description}</p>

      {items && items.length > 0 ? (
        <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-sm text-slate-700">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {href ? (
        <div className="mt-auto pt-5">
          <Link
            href={href}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            <span>{linkLabel}</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      ) : null}
    </article>
  );
}
