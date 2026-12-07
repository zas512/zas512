import Unicorn from "@/components/Unicorn";
import { profile } from "@/lib/data";
import { ArrowRight, FileText, Mail } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate mt-16 overflow-hidden border-b border-border bg-background text-foreground"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--glow-2)_0%,transparent_58%)]"
      />
      <div aria-hidden="true" className="absolute inset-0">
        <Unicorn
          src="/src/img/index/hero-bg.json"
          poster="/src/img/index/hero-bg.webp"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#0009,transparent_84%)]"
      />
      <div className="pointer-events-none relative mx-auto min-h-150 w-full max-w-screen-2xl px-5 pt-12 pb-12 md:min-h-[max(42rem,calc(100svh-4rem))] md:px-8 md:pt-20 xl:px-10 xl:pt-41.25">
        <div className="max-w-5xl">
          <h1 className="nd-heading-2xl" id="hero-title">
            Shipping full-stack <br className="hidden md:block" />
            <span className="font-light">
              products with intelligent, real-time systems.
            </span>
          </h1>
          <p className="nd-body-xl mt-5 max-w-[30rem] font-medium text-foreground-muted md:mt-6">
            I&apos;m {profile.name}, a full-stack engineer building React and
            Next.js apps, Python APIs, and real-time voice systems.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-2.5 md:mt-13">
            <a
              href="#work"
              className="portfolio-action pointer-events-auto bg-foreground pl-5 text-background hover:opacity-85"
            >
              See what shipped
              <span className="flex size-8 items-center justify-center rounded-full bg-background text-accent">
                <ArrowRight aria-hidden="true" className="size-4" />
              </span>
            </a>
            <Link
              href="/resume"
              className="portfolio-action pointer-events-auto border border-border-strong bg-background/70 text-foreground hover:border-accent"
            >
              Résumé <FileText aria-hidden="true" className="size-4" />
            </Link>
            <a
              href={`mailto:${profile.email}`}
              className="portfolio-action pointer-events-auto border border-border-strong bg-background/70 text-foreground hover:border-accent"
            >
              Email <Mail aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
