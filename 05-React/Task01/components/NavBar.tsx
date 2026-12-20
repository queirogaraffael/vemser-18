"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { NavButton } from "./NavButton";

export interface NavItem {
  readonly label: string;
  readonly href: string;
}

interface NavBarProps {
  readonly items: readonly NavItem[];
}

export default function NavBar({ items }: NavBarProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav aria-label="Navegação principal" className="relative">
      <div className="flex items-center justify-end md:hidden">
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="menu-navegacao"
          aria-label={menuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-800 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
        >
          {menuOpen ? "Fechar" : "Menu"}
        </button>
      </div>

      <ul
        id="menu-navegacao"
        className={`${
          menuOpen ? "mt-3 flex" : "hidden"
        } flex-col gap-1.5 border-t border-slate-200 pt-3 md:mt-0 md:flex md:flex-row md:items-center md:gap-2 md:border-t-0 md:pt-0`}
      >
        {items.map((item) => {
          const isActive = pathname === item.href;
          return (
            <li key={item.href} onClick={() => setMenuOpen(false)}>
              <NavButton
                label={item.label}
                href={item.href}
                active={isActive}
                className="w-full justify-start md:w-auto md:justify-center"
              />
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
