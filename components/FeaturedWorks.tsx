import Image from "next/image";
import Link from "next/link";
import { featuredItems } from "@/lib/portfolio";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function FeaturedWorks() {
  return (
    <section
      id="featured"
      aria-labelledby="featured-title"
      className="bg-bone py-24 sm:py-32"
    >
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Recent stories"
            title={
              <>
                Moments worth{" "}
                <span className="italic text-verde-deep">keeping</span>.
              </>
            }
            description="A few frames from this season's weddings, engagements, and events. Every shoot is treated like the only one."
          />
          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-3 text-[10px] uppercase tracking-wider3 text-ink/70 transition-colors hover:text-verde-deep"
          >
            View full portfolio
            <span
              aria-hidden
              className="block h-px w-6 bg-current transition-all duration-300 group-hover:w-10"
            />
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {featuredItems.map((item, i) => {
            const span =
              item.span === "tall"
                ? "row-span-2 aspect-[3/4]"
                : item.span === "wide"
                  ? "col-span-2 aspect-[16/10]"
                  : "aspect-square";
            return (
              <Reveal
                key={item.id}
                delay={i * 80}
                className={`group relative overflow-hidden rounded-sm bg-ink/5 ring-1 ring-inset ring-verde/0 transition-all duration-500 hover:ring-verde/30 ${span}`}
              >
                <Link
                  href={`/portfolio#${item.category}`}
                  className="block h-full w-full"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-ink-deep/85 via-ink-deep/30 to-transparent p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="text-[10px] uppercase tracking-wider3 text-verde-soft">
                      {item.category}
                    </p>
                    <p className="mt-1 font-display text-lg font-light text-bone">
                      {item.title}
                    </p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
