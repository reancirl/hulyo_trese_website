import Link from "next/link";
import { navigation, site } from "@/lib/site";
import { Container } from "./Container";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-verde/15 bg-ink-deep text-bone">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-verde/60 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[80%] -translate-x-1/2 rounded-full bg-verde/10 blur-3xl"
      />

      <Container className="relative py-20">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-4"
              aria-label={`${site.name} — home`}
            >
              <Logo size={56} onDark />
              <span className="font-display text-2xl tracking-wide">
                <span className="italic text-verde-soft">Hulyo</span> Trese
              </span>
            </Link>
            <p className="mt-7 max-w-md text-bone-soft/70">
              {site.shortDescription}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-gradient-to-b from-verde-soft to-verde px-5 py-2.5 text-[10px] uppercase tracking-wider3 text-ink-deep transition-all hover:-translate-y-0.5 hover:shadow-gilded"
              >
                Book a shoot
                <span aria-hidden className="block h-px w-5 bg-current" />
              </Link>
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full border border-verde/30 px-5 py-2.5 text-[10px] uppercase tracking-wider3 text-bone hover:border-verde hover:text-verde"
              >
                Facebook
                <span aria-hidden className="block h-px w-5 bg-current" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] uppercase tracking-wider3 text-verde-soft">
              Sitemap
            </p>
            <ul className="mt-5 space-y-3 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-bone-soft/80 transition-colors hover:text-verde"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[10px] uppercase tracking-wider3 text-verde-soft">
              Studio
            </p>
            <address className="mt-5 space-y-2 text-sm not-italic text-bone-soft/80">
              <p>
                {site.city}, {site.region}
              </p>
              <p>{site.country}</p>
              <p>
                <a href={`mailto:${site.email}`} className="hover:text-verde">
                  {site.email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                  className="hover:text-verde"
                >
                  {site.phone}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-4 border-t border-verde/15 pt-8 text-[10px] uppercase tracking-wider3 text-bone-soft/55 md:flex-row md:items-center">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>
            Photo & video coverage · Weddings · Engagements · Events
          </p>
        </div>
      </Container>
    </footer>
  );
}
