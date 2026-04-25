import Link from "next/link";
import { ReactNode } from "react";

type Variant = "solid" | "outline" | "ghost";
type Tone = "dark" | "light";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  tone?: Tone;
  className?: string;
  ariaLabel?: string;
};

export function Button({
  href,
  children,
  variant = "solid",
  tone = "dark",
  className = "",
  ariaLabel,
}: Props) {
  const base =
    "group inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-[11px] uppercase tracking-wider3 transition-all duration-300 will-change-transform";

  // Verde-soft → verde gradient with a leaf-green glow shadow reads as
  // primary brand color while keeping a luxurious lift on hover.
  const styles: Record<Tone, Record<Variant, string>> = {
    dark: {
      solid:
        "bg-gradient-to-b from-verde-soft to-verde text-ink-deep shadow-gilded-sm hover:-translate-y-0.5 hover:shadow-gilded",
      outline:
        "border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-bone",
      ghost: "text-ink hover:text-verde-deep",
    },
    light: {
      solid:
        "bg-gradient-to-b from-verde-soft to-verde text-ink-deep shadow-gilded-sm hover:-translate-y-0.5 hover:shadow-gilded",
      outline:
        "border border-bone/40 text-bone hover:border-verde hover:text-verde",
      ghost: "text-bone hover:text-verde",
    },
  };

  const isExternal = href.startsWith("http") || href.startsWith("mailto:");
  const cls = `${base} ${styles[tone][variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      <span
        aria-hidden
        className="block h-px w-6 bg-current transition-all duration-300 group-hover:w-10"
      />
    </>
  );

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={cls}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} aria-label={ariaLabel} className={cls}>
      {content}
    </Link>
  );
}
