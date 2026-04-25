export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  shoot: "Wedding" | "Engagement" | "Event";
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "We didn't realize how much we'd forget until we watched the film. Hulyo Trese gave us back the day — the small jokes, the way Lolo cried, all of it.",
    name: "Maria & Joaquin",
    role: "Married in Davao, 2024",
    shoot: "Wedding",
  },
  {
    quote:
      "They made us forget the camera was there. The photos look like the way the afternoon actually felt — slow, warm, ours.",
    name: "Anna & Mart",
    role: "Engaged, Eden Nature Park",
    shoot: "Engagement",
  },
  {
    quote:
      "Booked them for our brand launch and they delivered the SDE before we even left the venue. Genuinely impressed by the turnaround.",
    name: "Karla R.",
    role: "Marketing Lead, Davao",
    shoot: "Event",
  },
  {
    quote:
      "Affordable without feeling cheap. We've recommended Hulyo Trese to three couples already — every one of them has thanked us.",
    name: "Patrick & Joy",
    role: "Married in General Santos",
    shoot: "Wedding",
  },
];
