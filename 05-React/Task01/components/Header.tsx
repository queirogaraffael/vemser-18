import Link from "next/link";
import NavBar, { type NavItem } from "./NavBar";

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Início", href: "/" },
  { label: "Transpilação TS → JS", href: "/transpilacao" },
  { label: "React com Vite", href: "/react-vite" },
  { label: "Next.js", href: "/nextjs" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-700 text-sm font-bold text-white"
          >
            RN
          </span>
          <span className="text-lg font-bold tracking-tight">
            Guia <span className="text-emerald-700">React &amp; Next</span>
          </span>
        </Link>

        <NavBar items={NAV_ITEMS} />
      </div>
    </header>
  );
}
