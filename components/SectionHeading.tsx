import { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
}: Props) {
  const isCenter = align === "center";
  const isLight = tone === "light";

  return (
    <div
      className={`max-w-3xl ${isCenter ? "mx-auto text-center" : ""} ${
        isLight ? "text-bone" : "text-ink"
      }`}
    >
      {eyebrow ? (
        <div
          className={`flex items-center gap-3 ${
            isCenter ? "justify-center" : ""
          }`}
        >
          <span
            aria-hidden
            className={`block h-px w-9 ${
              isLight ? "bg-verde/70" : "bg-verde-deep/60"
            }`}
          />
          <p
            className={`text-[10px] uppercase tracking-wider3 ${
              isLight ? "text-verde-soft" : "text-verde-deep"
            }`}
          >
            {eyebrow}
          </p>
          <span
            aria-hidden
            className={`block h-px w-9 ${
              isLight ? "bg-verde/70" : "bg-verde-deep/60"
            } ${isCenter ? "" : "hidden"}`}
          />
        </div>
      ) : null}
      <h2 className="mt-6 font-display text-4xl font-light leading-[1.02] sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-6 text-base leading-relaxed sm:text-lg ${
            isLight ? "text-bone-soft/80" : "text-ink-soft/75"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
