import type { Metadata } from "next";
import { site } from "./site";

type PageMetaInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
};

const defaultOg =
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80";

export function pageMetadata({
  title,
  description,
  path = "/",
  image = defaultOg,
}: PageMetaInput): Metadata {
  const url = new URL(path, site.url).toString();
  const fullTitle =
    title === site.name ? site.name : `${title} — ${site.name}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      title: fullTitle,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
      locale: "en_PH",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${site.url}#business`,
    name: site.name,
    image: defaultOg,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    priceRange: "₱₱",
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: site.country,
    },
    areaServed: site.serviceArea.map((a) => ({
      "@type": "AdministrativeArea",
      name: a,
    })),
    sameAs: [site.facebook],
    description: site.shortDescription,
    foundingDate: site.founded,
    makesOffer: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Wedding Photography & Videography",
          serviceType: "Wedding Coverage",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Engagement Shoots",
          serviceType: "Engagement Photography",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Event Coverage",
          serviceType: "Event Photography & Videography",
        },
      },
    ],
  } as const;
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: new URL(item.path, site.url).toString(),
    })),
  } as const;
}
