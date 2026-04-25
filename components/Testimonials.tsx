import { testimonials } from "@/lib/testimonials";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-title"
      className="relative bg-bone-warm py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-verde/40 to-transparent"
      />
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Words from couples & clients"
          title={
            <>
              Real people.{" "}
              <span className="italic text-verde-deep">Real days.</span>
            </>
          }
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 120}
              as="article"
              className="relative rounded-sm border border-ink/10 bg-bone p-9 shadow-[0_24px_60px_-32px_rgba(13,22,18,0.18)] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_30px_70px_-32px_rgba(13,22,18,0.28)]"
            >
              <span
                aria-hidden
                className="absolute -top-5 left-7 font-display text-7xl text-verde"
              >
                &ldquo;
              </span>
              <blockquote className="font-display text-xl font-light leading-relaxed text-ink sm:text-2xl">
                {t.quote}
              </blockquote>
              <footer className="mt-7 flex items-center justify-between gap-4 border-t border-verde/20 pt-5">
                <div>
                  <p className="font-medium text-ink">{t.name}</p>
                  <p className="text-[10px] uppercase tracking-wider3 text-ink-soft/60">
                    {t.role}
                  </p>
                </div>
                <span className="rounded-full border border-verde/30 px-3 py-1 text-[10px] uppercase tracking-wider3 text-verde-deep">
                  {t.shoot}
                </span>
              </footer>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
