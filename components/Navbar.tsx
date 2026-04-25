"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "bg-ink-deep/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(115,155,72,0.22)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12">
        <Link
          href="/"
          aria-label={`${site.name} — home`}
          className="group flex items-center gap-3 text-bone"
        >
          <Logo size={44} onDark priority />
          <span className="hidden font-display text-xl tracking-wide text-bone sm:block">
            <span className="italic text-verde-soft">Hulyo</span>
            <span className="text-bone"> Trese</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
          {navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-[11px] uppercase tracking-wider3 transition-colors ${
                  active ? "text-verde" : "text-bone/85 hover:text-verde-soft"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px bg-verde transition-all duration-300 ${
                    active ? "w-full" : "w-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-b from-verde-soft to-verde px-6 py-2.5 text-[10px] uppercase tracking-wider3 text-ink-deep shadow-gilded-sm transition-all hover:-translate-y-0.5 hover:shadow-gilded"
          >
            Book a shoot
            <span aria-hidden className="block h-px w-5 bg-current" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="relative z-50 grid h-10 w-10 place-items-center rounded-full border border-verde/40 text-bone md:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <span
            className={`block h-0.5 w-5 bg-current transition-transform ${
              open ? "translate-y-[3px] rotate-45" : "-translate-y-1"
            }`}
          />
          <span
            className={`block h-0.5 w-5 bg-current transition-transform ${
              open ? "-translate-y-[3px] -rotate-45" : "translate-y-1"
            }`}
          />
        </button>
      </div>

      <div
        className={`md:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        } fixed inset-0 z-40 transition-opacity duration-300`}
      >
        <div className="absolute inset-0 bg-ink-deep/95 backdrop-blur-md" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(115,155,72,0.18),transparent_55%)]" />
        <nav
          className="relative z-10 flex h-full flex-col items-start justify-center gap-6 px-8"
          aria-label="Mobile"
        >
          <span
            aria-hidden
            className="mb-4 block h-px w-16 bg-gradient-to-r from-transparent via-verde to-transparent"
          />
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-display text-4xl text-bone transition-colors hover:text-verde"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-6 inline-flex rounded-full bg-gradient-to-b from-verde-soft to-verde px-6 py-3 text-[10px] uppercase tracking-wider3 text-ink-deep"
          >
            Book a shoot
          </Link>
        </nav>
      </div>
    </header>
  );
}
