"use client";

import Image from "next/image";
import { useEffect } from "react";
import type { PortfolioItem } from "@/lib/portfolio";

type Props = {
  item: PortfolioItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
};

export function Lightbox({ item, onClose, onPrev, onNext }: Props) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — enlarged view`}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 px-4 py-10 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close"
        className="absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-full border border-bone/30 text-bone transition-colors hover:border-verde hover:text-verde"
      >
        <span aria-hidden className="text-xl leading-none">×</span>
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        aria-label="Previous image"
        className="absolute left-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-bone/30 text-bone transition-colors hover:border-verde hover:text-verde sm:grid"
      >
        <span aria-hidden>‹</span>
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        aria-label="Next image"
        className="absolute right-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-bone/30 text-bone transition-colors hover:border-verde hover:text-verde sm:grid"
      >
        <span aria-hidden>›</span>
      </button>

      <figure
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[85vh] w-full max-w-5xl"
      >
        <div className="relative w-full overflow-hidden rounded-sm bg-ink-soft">
          <Image
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="h-auto max-h-[80vh] w-full object-contain"
            priority
          />
        </div>
        <figcaption className="mt-4 flex items-center justify-between text-xs uppercase tracking-wider2 text-bone-soft/70">
          <span>{item.title}</span>
          <span className="text-verde-soft">{item.category}</span>
        </figcaption>
      </figure>
    </div>
  );
}
