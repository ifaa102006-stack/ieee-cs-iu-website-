import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "yellow" | "sky" | "navy" | "outlineLight" | "outlineNavy";

interface BrandButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: ButtonVariant;
  external?: boolean;
  className?: string;
  children: ReactNode;
  type?: "button" | "submit";
  ariaLabel?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  yellow:
    "bg-yellow text-navy font-bold hover:bg-yellow-hover shadow-sm shadow-black/15 border border-yellow",
  sky: "bg-sky text-navy font-bold hover:bg-sky/90 shadow-sm shadow-black/10 border border-sky",
  navy: "bg-navy text-white font-semibold hover:bg-navy-deep shadow-sm border border-navy",
  outlineLight:
    "bg-transparent text-white font-semibold border border-sky/60 hover:border-yellow hover:text-yellow",
  outlineNavy:
    "bg-white text-navy font-semibold border border-navy/25 hover:border-navy hover:bg-surface-muted",
};

export function BrandButton({
  href,
  onClick,
  variant = "yellow",
  external = false,
  className = "",
  children,
  type = "button",
  ariaLabel,
}: BrandButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm sm:text-[15px] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow cursor-pointer";
  const classes = `${base} ${VARIANT_CLASSES[variant]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          aria-label={ariaLabel}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        href={href}
        onClick={onClick}
        className={classes}
        aria-label={ariaLabel}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
