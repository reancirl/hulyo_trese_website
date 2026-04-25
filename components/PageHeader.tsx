import Image from "next/image";
import { Container } from "./Container";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  image?: string;
};

export function PageHeader({
  eyebrow,
  title,
  description,
  image = "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=2400&q=80",
}: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-ink-deep pt-32 text-bone sm:pt-40 grain">
      <div className="absolute inset-0 -z-10 opacity-55">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-deep/85 via-ink-deep/70 to-ink-deep" />
        <div className="absolute inset-0 bg-ink-vignette" />
      </div>

      <Container className="relative pb-24 sm:pb-32">
        <div className="max-w-3xl animate-fade-up">
          <div className="flex items-center gap-3">
            <span
              aria-hidden
              className="block h-px w-10 bg-gradient-to-r from-transparent to-verde"
            />
            <p className="text-[10px] uppercase tracking-wider3 text-verde-soft">
              {eyebrow}
            </p>
          </div>
          <h1 className="mt-7 font-display text-5xl font-light leading-[1.02] sm:text-6xl md:text-7xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-6 max-w-xl text-base leading-relaxed text-bone-soft/80 sm:text-lg">
              {description}
            </p>
          ) : null}
        </div>
      </Container>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-verde/60 to-transparent"
      />
    </section>
  );
}
