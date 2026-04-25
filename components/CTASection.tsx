import Image from "next/image";
import { Button } from "./Button";
import { Container } from "./Container";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  image?: string;
};

export function CTASection({
  eyebrow = "Let's make something",
  title = "Got a date? Let's talk.",
  description = "Reach out with a few details — date, location, what you have in mind — and we'll send back availability and pricing within 24 hours.",
  primaryHref = "/contact",
  primaryLabel = "Book a shoot",
  secondaryHref = "/services",
  secondaryLabel = "View services",
  image = "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=2000&q=80",
}: Partial<Props> & { title?: string }) {
  return (
    <section
      aria-labelledby="cta-title"
      className="relative isolate overflow-hidden bg-ink-deep py-28 text-bone sm:py-36 grain"
    >
      <div className="absolute inset-0 -z-10 opacity-35">
        <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-deep via-ink-deep/85 to-ink-deep" />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-verde/60 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 left-1/2 h-72 w-[70%] -translate-x-1/2 rounded-full bg-verde/10 blur-3xl"
      />

      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span
              aria-hidden
              className="block h-px w-9 bg-gradient-to-r from-transparent to-verde"
            />
            <p className="text-[10px] uppercase tracking-wider3 text-verde-soft">
              {eyebrow}
            </p>
            <span
              aria-hidden
              className="block h-px w-9 bg-gradient-to-l from-transparent to-verde"
            />
          </div>
          <h2
            id="cta-title"
            className="mt-6 font-display text-4xl font-light leading-[1.05] sm:text-5xl md:text-6xl"
          >
            {title}
          </h2>
          {description ? (
            <p className="mx-auto mt-6 max-w-xl text-base text-bone-soft/80 sm:text-lg">
              {description}
            </p>
          ) : null}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button href={primaryHref} tone="dark" variant="solid">
              {primaryLabel}
            </Button>
            <Button href={secondaryHref} tone="light" variant="outline">
              {secondaryLabel}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
