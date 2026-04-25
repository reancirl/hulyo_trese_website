import Image from "next/image";
import { Button } from "./Button";
import { Container } from "./Container";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink-deep text-bone grain">
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2400&q=85"
          alt="Bride and groom in soft golden-hour light"
          fill
          priority
          sizes="100vw"
          className="object-cover animate-slow-zoom"
        />
        {/* Layered cinematic overlays — forest ink + warm vignette. */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-deep via-ink-deep/70 to-ink-deep/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-deep/85 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-ink-vignette" />
      </div>

      {/* Hairline verde rule along the bottom of the hero. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-verde/60 to-transparent"
      />

      <Container className="relative pb-28 pt-40 sm:pb-36">
        <div className="max-w-3xl animate-fade-up">
          <div className="flex items-center gap-3">
            <span
              aria-hidden
              className="block h-px w-10 bg-gradient-to-r from-transparent to-verde"
            />
            <p className="text-[10px] uppercase tracking-wider3 text-verde-soft">
              Weddings · Engagements · Events
            </p>
          </div>

          <h1 className="mt-8 font-display text-5xl font-light leading-[1.02] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
            The day,{" "}
            <span className="italic text-gilded">remembered</span>
            <br />
            <span className="text-bone-soft/95">
              — not just photographed.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-relaxed text-bone-soft/85 sm:text-lg">
            Hulyo Trese is a photo & video atelier based in Davao,
            shooting cinematic coverage across the Philippines. We move
            quietly, follow the light, and hand back something you'll
            actually want to revisit — for years.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="/contact" tone="dark" variant="solid">
              Book a shoot
            </Button>
            <Button href="/portfolio" tone="light" variant="outline">
              See recent work
            </Button>
          </div>

          {/* Trust line in the footer of the hero — a luxe signal. */}
          <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 text-[10px] uppercase tracking-wider3 text-bone-soft/55">
            <span className="inline-flex items-center gap-2">
              <span className="block h-px w-5 bg-verde" aria-hidden />
              Est. 2019
            </span>
            <span>Davao · Mindanao · PH-wide</span>
            <span>200+ stories filmed</span>
          </div>
        </div>
      </Container>

      <div className="pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 animate-fade-in text-[10px] uppercase tracking-wider3 text-bone-soft/60">
        Scroll
      </div>
    </section>
  );
}
