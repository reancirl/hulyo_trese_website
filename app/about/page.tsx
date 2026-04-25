import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata({
  title: "About Hulyo Trese — Photo & Video Studio in Davao",
  description:
    "We're a small Davao-based photo and video team telling weddings, engagements, and events as they actually happen — quietly, honestly, beautifully.",
  path: "/about",
});

const team = [
  {
    name: "Mark Aldrin",
    role: "Lead Photographer · Founder",
    photo:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=900&q=80",
    bio: "Started Hulyo Trese in 2019 after years of second-shooting weddings around Mindanao. Believes the best frames happen when no one is performing for the camera.",
  },
  {
    name: "Janelle Cruz",
    role: "Cinematographer",
    photo:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
    bio: "Cuts every wedding film herself. Comes from a documentary background — quiet on set, ruthless in the edit.",
  },
  {
    name: "Reggie Lim",
    role: "Second Photographer",
    photo:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=80",
    bio: "Catches the in-between moments — the laughter, the tears, the lola fixing a tie. Two cameras, no flash whenever the room allows it.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Who we are"
        title={
          <>
            A small team. <br />
            <span className="italic text-gilded">A patient lens.</span>
          </>
        }
        description="Hulyo Trese is a photo and video studio based in Davao City. We've been around since 2019, and we still treat every shoot like it's the only one."
        image="https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=2400&q=80"
      />

      <section className="bg-bone py-24 sm:py-32">
        <Container>
          <div className="grid items-start gap-14 md:grid-cols-12">
            <div className="md:col-span-5">
              <Reveal className="relative aspect-[4/5] overflow-hidden rounded-sm">
                <Image
                  src="https://images.unsplash.com/photo-1525258946800-98cfd641d0de?auto=format&fit=crop&w=1400&q=85"
                  alt="A couple walking through pine trees during a quiet engagement session"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
              </Reveal>
            </div>
            <div className="md:col-span-7">
              <Reveal as="article">
                <p className="text-xs uppercase tracking-wider3 text-verde-deep">
                  Our story
                </p>
                <h2 className="mt-5 font-display text-4xl leading-[1.05] text-ink sm:text-5xl">
                  We didn't set out to build a brand. We set out to{" "}
                  <span className="italic text-verde-deep">remember things</span>{" "}
                  properly.
                </h2>
                <div className="mt-7 space-y-5 text-base leading-relaxed text-ink-soft/80 sm:text-lg">
                  <p>
                    Hulyo Trese began in July 2019 — three friends, two
                    cameras, and a wedding in General Santos that almost
                    didn't get covered because the original team backed out
                    a week before. We said yes. It went well. Word travelled.
                  </p>
                  <p>
                    Five years and a few hundred shoots later, we still work
                    the same way: small team, no posing scripts, no trying
                    to make your day look like someone else's. We want it
                    to look like yours — because in twenty years that's the
                    one you'll want to watch.
                  </p>
                  <p>
                    Our work is cinematic by instinct, not by template. We
                    chase the light. We shoot a lot of film stills mixed
                    with digital. We edit warm. And we hand back a gallery
                    you'll actually open more than once.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-ink py-24 text-bone sm:py-32" aria-labelledby="approach">
        <Container>
          <div className="grid gap-12 md:grid-cols-2 md:gap-20">
            <Reveal>
              <p className="text-xs uppercase tracking-wider3 text-verde-soft">
                How we shoot
              </p>
              <h2
                id="approach"
                className="mt-5 font-display text-4xl leading-[1.05] sm:text-5xl"
              >
                Cinematic, but never staged.
              </h2>
            </Reveal>
            <Reveal delay={120} className="space-y-6 text-bone-soft/80">
              <p className="text-lg leading-relaxed">
                We treat every shoot as documentary first, art direction
                second. That means we'll guide you when it helps — and
                disappear when it doesn't. The good frames are usually the
                ones nobody saw coming.
              </p>
              <ul className="grid gap-4 text-sm sm:grid-cols-2">
                {[
                  "Honest direction",
                  "Two-camera coverage",
                  "Warm, filmic colour",
                  "Quiet on the floor",
                  "Same-week previews",
                  "Galleries that last",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 border-t border-bone/10 pt-4 uppercase tracking-wider2"
                  >
                    <span className="h-px w-6 bg-verde" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-bone py-24 sm:py-32" aria-labelledby="team">
        <Container>
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-wider3 text-verde-deep">
              The team
            </p>
            <h2
              id="team"
              className="mt-5 font-display text-4xl leading-[1.05] text-ink sm:text-5xl"
            >
              Three people on every wedding. <br />
              <span className="italic text-verde-deep">By design.</span>
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 120} as="article">
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-ink/5">
                  <Image
                    src={m.photo}
                    alt={`${m.name}, ${m.role}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-1000 hover:scale-[1.04]"
                  />
                </div>
                <h3 className="mt-6 font-display text-2xl text-ink">
                  {m.name}
                </h3>
                <p className="text-xs uppercase tracking-wider2 text-verde-deep">
                  {m.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft/75">
                  {m.bio}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        eyebrow="Want to meet?"
        title="Coffee in Davao, or a video call."
        description="We'd love to hear about your day before talking pricing. Send us a message and we'll set something up."
        primaryLabel="Say hello"
      />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
    </>
  );
}
