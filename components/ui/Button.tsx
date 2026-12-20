import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "ghost" | "quiet";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  className?: string;
  external?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
}

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3 text-sm font-medium tracking-tight transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-50 disabled:pointer-events-none";

const shine =
  "pointer-events-none absolute inset-0 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-[120%]";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-b from-gold-bright via-gold to-gold-deep text-void shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_14px_36px_-16px_rgba(217,164,65,0.7)] hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_20px_44px_-16px_rgba(217,164,65,0.85)] active:translate-y-0",
  outline:
    "border border-edge-2 bg-white/[0.03] text-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur hover:-translate-y-0.5 hover:border-gold/50 hover:bg-gold/[0.07] active:translate-y-0",
  ghost: "text-dim hover:text-fg",
  quiet:
    "rounded-lg border border-edge bg-panel px-4 py-2 text-xs font-mono text-dim hover:border-gold/40 hover:text-fg",
};

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  external,
  type = "button",
  disabled,
  ariaLabel,
}: ButtonProps) {
  const cls = cn(base, variants[variant], className);

  const inner = (
    <>
      {variant === "primary" && <span className={shine} aria-hidden />}
      <span className="relative inline-flex items-center gap-2.5">{children}</span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={cls}
        aria-label={ariaLabel}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={cls} disabled={disabled} aria-label={ariaLabel}>
      {inner}
    </button>
  );
}
