export const site = {
  name: "Hulyo Trese",
  tagline: "Cinematic photography & videography from the South.",
  shortDescription:
    "Wedding, engagement, and event coverage built around honest moments — based in Mindanao, available across the Philippines.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://hulyotrese.com",
  facebook:
    process.env.NEXT_PUBLIC_FB_URL ?? "https://www.facebook.com/hulyotrese",
  email: "hello@hulyotrese.com",
  phone: "+63 900 000 0000",
  city: "Davao City",
  region: "Davao del Sur",
  country: "Philippines",
  serviceArea: ["Davao Region", "Mindanao", "Visayas", "Luzon"],
  founded: "2019",
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
] as const;
