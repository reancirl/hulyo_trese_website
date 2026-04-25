import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { services } from "@/lib/services";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata({
  title: "Services — Wedding, Engagement & Event Coverage",
  description:
    "Photo and video packages for weddings, engagements, and events across the Philippines. Transparent inclusions, custom quotes, fast turnaround.",
  path: "/services",
});

const process = [
  {
    step: "01",
    title: "Inquire",
    body: "Send a message with your date and a few details. We reply within 24 hours with availability and a quote.",
  },
  {
    step: "02",
    title: "Plan",
    body: "We hop on a quick call (or coffee, in Davao) to walk through the day, locations, and the kind of coverage you're after.",
  },
  {
    step: "03",
    title: "Shoot",
    body: "Two photographers and a cinematographer on the floor. Quiet, calm, and ready for the moments you can't re-do.",
  },
  {
    step: "04",
    title: "Deliver",
    body: "Sneak peeks within the week. Full gallery within 30 days. Wedding film within 60. Cloud + USB delivery.",
  },
];

const offerJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Wedding, Engagement, and Event Photography & Videography",
  provider: { "@id": `${site.url}#business` },
  areaServed: site.serviceArea.map((a) => ({
    "@type": "AdministrativeArea",
    name: a,
  })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Coverage packages",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      name: s.title,
      description: s.description,
      itemOffered: {
        "@type": "Service",
        name: s.title,
        description: s.tagline,
      },
    })),
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="What we offer"
        title={
          <>
            Three things, <br />
            <span className="italic text-gilded">done well.</span>
          </>
        }
        description="Every package is a starting point — we'll tailor the inclusions to fit your day, your venue, and your budget."
        image="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=2400&q=80"
      />

      <section className="bg-bone">
        {services.map((service, i) => {
          const isEven = i % 2 === 0;
          return (
            <article
              key={service.slug}
              id={service.slug}
              className="border-b border-ink/10 py-24 last:border-b-0 sm:py-32"
            >
              <Container>
                <div
                  className={`grid items-center gap-12 md:grid-cols-12 md:gap-16 ${
                    isEven ? "" : "md:[&>*:first-child]:order-2"
                  }`}
                >
                  <Reveal className="md:col-span-6">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-ink/5 md:aspect-[5/6]">
                      <Image
                        src={service.cover}
                        alt={`${service.title} sample`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-[1500ms] hover:scale-[1.04]"
                      />
                    </div>
                  </Reveal>
                  <div className="md:col-span-6">
                    <Reveal>
                      <p className="text-xs uppercase tracking-wider3 text-verde-deep">
                        {service.duration}
                      </p>
                      <h2 className="mt-4 font-display text-4xl leading-[1.05] text-ink sm:text-5xl md:text-6xl">
                        {service.title}
                      </h2>
                      <p className="mt-5 max-w-xl text-lg italic text-ink-soft/70">
                        {service.tagline}
                      </p>
                      <p className="mt-5 max-w-xl leading-relaxed text-ink-soft/85">
                        {service.description}
                      </p>
                    </Reveal>

                    <Reveal delay={120}>
                      <ul className="mt-9 grid gap-3 sm:grid-cols-2">
                        {service.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-3 text-sm text-ink-soft/80"
                          >
                            <span
                              aria-hidden
                              className="mt-2 inline-block h-px w-5 flex-shrink-0 bg-verde-deep"
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </Reveal>

                    <Reveal delay={200}>
                      <div className="mt-10 flex flex-wrap items-center gap-5">
                        <Button
                          href={`/contact?service=${service.slug}`}
                          tone="dark"
                          variant="solid"
                        >
                          Request a quote
                        </Button>
                        <span className="text-xs uppercase tracking-wider2 text-ink-soft/50">
                          Pricing on request · {service.startsAt}
                        </span>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </Container>
            </article>
          );
        })}
      </section>

      <section className="bg-ink py-24 text-bone sm:py-32" aria-labelledby="process">
        <Container>
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-wider3 text-verde-soft">
              How it works
            </p>
            <h2
              id="process"
              className="mt-5 font-display text-4xl leading-[1.05] sm:text-5xl"
            >
              From inquiry to gallery, in four simple steps.
            </h2>
          </div>

          <div className="mt-16 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 100}>
                <p className="font-display text-5xl text-verde">{p.step}</p>
                <h3 className="mt-3 font-display text-2xl">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-bone-soft/75">
                  {p.body}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        eyebrow="Quote in 24 hours"
        title="Tell us about your day."
        description="Pricing is built around what you actually need — no inflated tiers. We'll send a clear, itemized quote within a day."
        primaryLabel="Request a quote"
      />

      <JsonLd
        data={[
          offerJsonLd,
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        ]}
      />
    </>
  );
}
