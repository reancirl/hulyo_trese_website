import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { CTASection } from "@/components/CTASection";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { portfolio } from "@/lib/portfolio";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata({
  title: "Portfolio — Recent Weddings, Engagements & Events",
  description:
    "A growing archive of stories we've shot — weddings, engagements, and events from across the Philippines. Filter, browse, and open in lightbox.",
  path: "/portfolio",
});

const galleryJsonLd = {
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  name: `${site.name} — Portfolio`,
  url: `${site.url}/portfolio`,
  image: portfolio.slice(0, 8).map((p) => ({
    "@type": "ImageObject",
    contentUrl: p.src,
    name: p.title,
    description: p.alt,
  })),
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Selected work"
        title={
          <>
            Stories, <br />
            <span className="italic text-gilded">in frames.</span>
          </>
        }
        description="A small slice of our recent shoots. Click any image for the full view — or filter by category to see only what you're looking for."
        image="https://images.unsplash.com/photo-1530023367847-a683933f4172?auto=format&fit=crop&w=2400&q=80"
      />

      <section className="bg-bone py-20 sm:py-28">
        <Container>
          <PortfolioGrid />
        </Container>
      </section>

      <CTASection
        eyebrow="Liked what you saw?"
        title="Let's add yours to the archive."
        primaryLabel="Start an inquiry"
      />

      <JsonLd
        data={[
          galleryJsonLd,
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Portfolio", path: "/portfolio" },
          ]),
        ]}
      />
    </>
  );
}
