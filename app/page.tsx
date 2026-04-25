import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { FeaturedWorks } from "@/components/FeaturedWorks";
import { ServicesOverview } from "@/components/ServicesOverview";
import { Testimonials } from "@/components/Testimonials";
import { CTASection } from "@/components/CTASection";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata({
  title: "Wedding & Event Photography in the Philippines",
  description:
    "Hulyo Trese — cinematic wedding, engagement, and event coverage based in Davao. Available across the Philippines. Book a shoot today.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedWorks />
      <ServicesOverview />
      <Testimonials />
      <CTASection
        eyebrow="Ready when you are"
        title="Let's tell your story."
        description="A few details is all we need to start. Tell us your date, the vibe you're after, and we'll take it from there."
      />
    </>
  );
}
