"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { portfolio, type PortfolioCategory } from "@/lib/portfolio";
import { Lightbox } from "./Lightbox";

const FILTERS: { label: string; value: PortfolioCategory }[] = [
  { label: "All", value: "all" },
  { label: "Weddings", value: "weddings" },
  { label: "Engagements", value: "engagements" },
  { label: "Events", value: "events" },
];

export function PortfolioGrid({
  initialCategory = "all",
}: {
  initialCategory?: PortfolioCategory;
}) {
  const [active, setActive] = useState<PortfolioCategory>(initialCategory);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      active === "all"
        ? portfolio
        : portfolio.filter((p) => p.category === active),
    [active],
  );

  const openAt = (i: number) => setActiveIndex(i);
  const close = () => setActiveIndex(null);
  const prev = () =>
    setActiveIndex((i) =>
      i === null ? null : (i - 1 + filtered.length) % filtered.length,
    );
  const next = () =>
    setActiveIndex((i) => (i === null ? null : (i + 1) % filtered.length));

  return (
    <>
      <div
        role="tablist"
        aria-label="Portfolio categories"
        className="mb-10 flex flex-wrap items-center gap-2"
      >
        {FILTERS.map((f) => {
          const isActive = active === f.value;
          return (
            <button
              key={f.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(f.value)}
              className={`rounded-full border px-5 py-2.5 text-xs uppercase tracking-wider2 transition-all ${
                isActive
                  ? "border-ink bg-ink text-bone"
                  : "border-ink/15 text-ink/70 hover:border-ink/40 hover:text-ink"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((item, i) => {
          const span =
            item.span === "tall"
              ? "row-span-2 aspect-[3/4]"
              : item.span === "wide"
                ? "col-span-2 aspect-[16/10]"
                : "aspect-square";
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => openAt(i)}
              aria-label={`Open ${item.title}`}
              className={`group relative overflow-hidden rounded-sm bg-ink/5 ${span} focus:outline-none focus-visible:ring-2 focus-visible:ring-verde`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 translate-y-2 p-5 text-left opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="text-[10px] uppercase tracking-wider3 text-verde-soft">
                  {item.category}
                </p>
                <p className="mt-1 font-display text-lg text-bone">
                  {item.title}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <Lightbox
        item={activeIndex === null ? null : filtered[activeIndex]}
        onClose={close}
        onPrev={prev}
        onNext={next}
      />
    </>
  );
}
