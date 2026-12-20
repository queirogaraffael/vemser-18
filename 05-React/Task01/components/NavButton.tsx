import Link from "next/link";
import type { ReactNode } from "react";

export interface NavButtonProps {
  readonly label: string;
  readonly href?: string;
  readonly onClick?: () => void;
  readonly active?: boolean;
  readonly variant?: "ghost" | "solid";
  readonly disabled?: boolean;
  readonly icon?: ReactNode;
  readonly className?: string;
}

const baseClasses =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:pointer-events-none disabled:opacity-50";

const variantClasses: Record<NonNullable<NavButtonProps["variant"]>, string> = {
  ghost: "text-slate-700 hover:bg-slate-100 hover:text-slate-950",
  solid: "bg-emerald-700 text-white hover:bg-emerald-800",
};

export function NavButton({
  label,
  href,
  onClick,
  active = false,
  variant = "ghost",
  disabled = false,
  icon,
  className = "",
}: NavButtonProps) {
  const activeClasses =
    active && variant === "ghost"
      ? "bg-emerald-50 text-emerald-900 ring-1 ring-emerald-300"
      : "";

  const classes = `${baseClasses} ${variantClasses[variant]} ${activeClasses} ${className}`.trim();

  if (href) {
    return (
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        className={classes}
      >
        {icon}
        <span>{label}</span>
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active || undefined}
      className={classes}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
