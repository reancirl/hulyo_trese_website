import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/services";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function ServicesOverview() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative bg-ink-deep py-24 text-bone sm:py-32 grain"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-verde/40 to-transparent"
      />
      <Container>
        <SectionHeading
          tone="light"
          eyebrow="What we shoot"
          title={
            <>
              Coverage that feels{" "}
              <span className="italic text-gilded">honest</span>.
            </>
          }
          description="Three things, done well. Pick the one that fits — we'll build the rest of the package around your day."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3 md:gap-8">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={i * 120}>
              <Link
                href={`/services#${service.slug}`}
                className="group relative block h-full overflow-hidden rounded-sm border border-verde/15 bg-ink-soft ring-1 ring-inset ring-bone/[0.03] transition-all duration-500 hover:-translate-y-1 hover:border-verde/40 hover:shadow-gilded-sm"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={service.cover}
                    alt={`${service.title} — sample frame`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover opacity-90 transition-all duration-[1200ms] ease-out group-hover:scale-[1.04] group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-deep via-ink-deep/40 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <p className="text-[10px] uppercase tracking-wider3 text-verde-soft">
                    {service.duration}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-light text-bone">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm text-bone-soft/75">
                    {service.tagline}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-3 text-[10px] uppercase tracking-wider3 text-verde transition-all group-hover:gap-5">
                    Explore
                    <span
                      aria-hidden
                      className="block h-px w-6 bg-verde transition-all duration-300 group-hover:w-10"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
