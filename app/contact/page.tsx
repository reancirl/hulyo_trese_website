import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata({
  title: "Contact — Book a Photo or Video Shoot",
  description:
    "Inquire about wedding, engagement, or event coverage with Hulyo Trese. We reply within 24 hours, Mondays through Saturdays.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Say hello"
        title={
          <>
            Let's talk about <br />
            <span className="italic text-gilded">your day.</span>
          </>
        }
        description="Send us a message below or reach us on Facebook. We answer every inquiry personally — usually within 24 hours."
        image="https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=2400&q=80"
      />

      <section className="bg-bone py-20 sm:py-28">
        <Container>
          <div className="grid gap-14 md:grid-cols-12">
            <div className="md:col-span-7">
              <ContactForm />
            </div>

            <aside className="md:col-span-5">
              <div className="sticky top-28 space-y-10">
                <div>
                  <p className="text-xs uppercase tracking-wider3 text-verde-deep">
                    Studio
                  </p>
                  <p className="mt-3 font-display text-2xl text-ink">
                    {site.city}, {site.region}
                  </p>
                  <p className="text-ink-soft/70">{site.country}</p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider3 text-verde-deep">
                    Direct
                  </p>
                  <ul className="mt-3 space-y-2 text-ink">
                    <li>
                      <a
                        href={`mailto:${site.email}`}
                        className="hover:text-verde-deep"
                      >
                        {site.email}
                      </a>
                    </li>
                    <li>
                      <a
                        href={`tel:${site.phone.replace(/\s/g, "")}`}
                        className="hover:text-verde-deep"
                      >
                        {site.phone}
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider3 text-verde-deep">
                    Social
                  </p>
                  <ul className="mt-3 space-y-2 text-ink">
                    <li>
                      <a
                        href={site.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 hover:text-verde-deep"
                      >
                        Facebook · @hulyotrese
                        <span aria-hidden>↗</span>
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="rounded-sm border border-ink/10 bg-bone-soft p-7">
                  <p className="text-xs uppercase tracking-wider3 text-verde-deep">
                    Response time
                  </p>
                  <p className="mt-3 font-display text-xl text-ink">
                    Mon–Sat, within 24 hours.
                  </p>
                  <p className="mt-2 text-sm text-ink-soft/70">
                    For urgent date checks, Facebook Messenger is the fastest
                    way to reach us.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
    </>
  );
}
