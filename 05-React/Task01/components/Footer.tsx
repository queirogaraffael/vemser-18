import Link from "next/link";

const FOOTER_LINKS = [
  { label: "Início", href: "/" },
  { label: "Transpilação TS → JS", href: "/transpilacao" },
  { label: "React com Vite", href: "/react-vite" },
  { label: "Next.js", href: "/nextjs" },
] as const;

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-sm font-semibold text-slate-900">Guia React &amp; Next</p>
          <p className="text-sm text-slate-600">
            &copy; {new Date().getFullYear()} Vem Ser 18 — Task 01 (Next.js App Router + Tailwind CSS).
          </p>
        </div>

        <nav aria-label="Links do rodapé">
          <ul className="flex flex-wrap gap-4">
            {FOOTER_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-[44px] items-center text-sm font-medium text-emerald-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
