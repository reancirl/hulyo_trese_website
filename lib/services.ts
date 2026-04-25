export type Service = {
  slug: "weddings" | "engagements" | "events";
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  bullets: string[];
  startsAt: string;
  duration: string;
  cover: string;
};

export const services: Service[] = [
  {
    slug: "weddings",
    shortTitle: "Weddings",
    title: "Wedding Coverage",
    tagline: "The full story — from the first look to the last dance.",
    description:
      "A full-day cinematic record of your wedding. We move quietly, follow the light, and let the day unfold. You get a film you'll actually want to rewatch, and stills that feel like memories — not poses.",
    bullets: [
      "Up to 12 hours of full-day coverage",
      "Two photographers + one cinematographer",
      "Cinematic highlight film (3–5 minutes)",
      "300+ edited high-resolution photos",
      "Online private gallery & USB delivery",
    ],
    startsAt: "Request Quote",
    duration: "Full-day · up to 12 hrs",
    cover:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "engagements",
    shortTitle: "Engagements",
    title: "Engagement Shoots",
    tagline: "A quiet afternoon. Just the two of you.",
    description:
      "An unhurried session in a place that means something to you — a beach in Samal, a coffee shop in Davao, the road home. We keep direction light. The point is to remember how it actually felt.",
    bullets: [
      "2–3 hour outdoor or in-studio session",
      "One photographer + one assistant",
      "60+ retouched photos",
      "Optional 60-second reel for social",
      "One outfit change included",
    ],
    startsAt: "Request Quote",
    duration: "Half-day · 2–3 hrs",
    cover:
      "https://images.unsplash.com/photo-1525258946800-98cfd641d0de?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "events",
    shortTitle: "Events",
    title: "Events Coverage",
    tagline: "Graduations, debuts, ceremonies — covered like it matters.",
    description:
      "Whether it's a grad walk, a corporate launch, or a family debut, we treat every event like it's the only one. Discreet on the floor, thorough in the edit, fast on delivery so you can share it while the day still feels close.",
    bullets: [
      "Hourly or full-event packages",
      "Photo + optional video coverage",
      "Same-day edit (SDE) on request",
      "150+ edited photos per event",
      "Cloud delivery within 7 days",
    ],
    startsAt: "Request Quote",
    duration: "From 4 hrs",
    cover:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1600&q=80",
  },
];

export function getService(slug: Service["slug"]) {
  return services.find((s) => s.slug === slug);
}
