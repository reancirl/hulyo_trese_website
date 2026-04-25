export type PortfolioCategory = "all" | "weddings" | "engagements" | "events";

export type PortfolioItem = {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "all">;
  src: string;
  alt: string;
  width: number;
  height: number;
  span?: "tall" | "wide" | "square";
};

export const portfolio: PortfolioItem[] = [
  {
    id: "w-001",
    title: "Maria & Joaquin — Davao",
    category: "weddings",
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80",
    alt: "Bride and groom embracing during golden hour ceremony in Davao",
    width: 1600,
    height: 2000,
    span: "tall",
  },
  {
    id: "w-002",
    title: "Vows in the rain — Samal Island",
    category: "weddings",
    src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1600&q=80",
    alt: "Outdoor wedding ceremony with sea view in Samal Island",
    width: 1600,
    height: 1200,
    span: "wide",
  },
  {
    id: "w-003",
    title: "First dance",
    category: "weddings",
    src: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=1200&q=80",
    alt: "Couple sharing first dance under warm reception lights",
    width: 1200,
    height: 1200,
    span: "square",
  },
  {
    id: "e-001",
    title: "Anna & Mart — Eden",
    category: "engagements",
    src: "https://images.unsplash.com/photo-1525258946800-98cfd641d0de?auto=format&fit=crop&w=1600&q=80",
    alt: "Engagement photo of couple walking through pine trees in Eden",
    width: 1600,
    height: 1067,
    span: "wide",
  },
  {
    id: "e-002",
    title: "Coffee on a Tuesday",
    category: "engagements",
    src: "https://images.unsplash.com/photo-1521543387181-ec3776615c8d?auto=format&fit=crop&w=1200&q=80",
    alt: "Couple laughing over coffee in a quiet local cafe",
    width: 1200,
    height: 1500,
    span: "tall",
  },
  {
    id: "e-003",
    title: "Sunset, Talikud",
    category: "engagements",
    src: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1600&q=80",
    alt: "Couple silhouetted against sunset on Talikud Island beach",
    width: 1600,
    height: 1067,
    span: "wide",
  },
  {
    id: "ev-001",
    title: "Graduation walk — Ateneo",
    category: "events",
    src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1600&q=80",
    alt: "Graduate raising hand during commencement ceremony",
    width: 1600,
    height: 1067,
    span: "wide",
  },
  {
    id: "ev-002",
    title: "Debut — 18 candles",
    category: "events",
    src: "https://images.unsplash.com/photo-1530023367847-a683933f4172?auto=format&fit=crop&w=1200&q=80",
    alt: "Debutante candle ceremony with warm ambient lighting",
    width: 1200,
    height: 1500,
    span: "tall",
  },
  {
    id: "ev-003",
    title: "Brand launch night",
    category: "events",
    src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1600&q=80",
    alt: "Crowd at corporate brand launch with stage lighting",
    width: 1600,
    height: 1067,
    span: "wide",
  },
  {
    id: "w-004",
    title: "Held — quiet moment before vows",
    category: "weddings",
    src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
    alt: "Bride holding hands with her father before walking the aisle",
    width: 1200,
    height: 1500,
    span: "tall",
  },
  {
    id: "ev-004",
    title: "Ceremony — Holy Cross",
    category: "events",
    src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1600&q=80",
    alt: "Church ceremony interior with candlelight",
    width: 1600,
    height: 1067,
    span: "wide",
  },
  {
    id: "e-004",
    title: "Backroad — Calinan",
    category: "engagements",
    src: "https://images.unsplash.com/photo-1502635385003-ee1e6a1a742d?auto=format&fit=crop&w=1200&q=80",
    alt: "Couple walking together on a quiet rural backroad",
    width: 1200,
    height: 1200,
    span: "square",
  },
];

export const featuredItems = portfolio.slice(0, 6);
