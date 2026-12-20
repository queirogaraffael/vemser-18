interface PageHeroProps {
  readonly badge: string;
  readonly title: string;
  readonly description: string;
}

export function PageHero({ badge, title, description }: PageHeroProps) {
  return (
    <section className="border-b border-slate-200 bg-slate-50 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <span className="inline-block rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-900">
          {badge}
        </span>
        <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
