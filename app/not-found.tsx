import Link from "next/link";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-ink text-bone">
      <Container>
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-wider3 text-verde-soft">
            404
          </p>
          <h1 className="mt-5 font-display text-5xl leading-[1.05] sm:text-6xl">
            That frame's missing.
          </h1>
          <p className="mt-5 text-bone-soft/70">
            The page you're looking for doesn't exist — or maybe it was
            cropped out. Try one of these instead.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/"
              className="rounded-full bg-verde px-6 py-3 text-xs uppercase tracking-wider2 text-ink hover:bg-verde-soft"
            >
              Go home
            </Link>
            <Link
              href="/portfolio"
              className="rounded-full border border-bone/30 px-6 py-3 text-xs uppercase tracking-wider2 text-bone hover:border-verde hover:text-verde"
            >
              See portfolio
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
