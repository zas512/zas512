import { profile } from "@/lib/data";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ThemedHeroScene } from "./themed-hero-scene";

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
      <div aria-hidden="true" className="portfolio-hero-scene absolute inset-0">
        <svg aria-hidden="true" className="pointer-events-none absolute size-0">
          <defs>
            {/* Fade the scene's baked-in black to transparency while keeping its RGB colors. */}
            <filter id="hero-black-key" colorInterpolationFilters="sRGB">
              <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  1 1 1 0 -0.035" />
            </filter>
          </defs>
        </svg>
        <ThemedHeroScene />
      </div>
      <div
        aria-hidden="true"
        className="portfolio-hero-shade pointer-events-none absolute inset-0"
      />
      <div className="portfolio-hero-content pointer-events-none relative mx-auto min-h-150 w-full max-w-screen-2xl px-5 pt-12 pb-12 md:min-h-[max(42rem,calc(100svh-4rem))] md:px-8 md:pt-20 xl:px-10 xl:pt-41.25">
        <div className="max-w-5xl">
          <h1 className="nd-heading-2xl" id="hero-title">
            Shipping{" "}
            <span className="max-[36rem]:whitespace-nowrap">full-stack</span>{" "}
            <br className="hidden md:block" />
            <span className="font-light">
              products with intelligent,{" "}
              <span className="max-[36rem]:whitespace-nowrap">real-time</span>{" "}
              systems.
            </span>
          </h1>
          <p className="nd-body-xl mt-5 max-w-120 font-medium text-foreground-muted md:mt-6">
            I&apos;m {profile.name}, a full-stack AI engineer building React and
            Next.js apps, Node.js and Python APIs, and real-time voice systems.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 max-[36rem]:mt-[clamp(1.25rem,3.5svh,2.25rem)] max-[36rem]:gap-x-3">
            <Link
              href="#work"
              className="portfolio-action liquid-control liquid-bright pointer-events-auto pl-5"
            >
              Selected work
              <span className="flex size-8 items-center justify-center rounded-full bg-background text-accent">
                <ArrowRight aria-hidden="true" className="size-4" />
              </span>
            </Link>
            <Link
              href="#contact"
              className="pointer-events-auto inline-flex min-h-11 items-center text-sm font-medium text-foreground underline-offset-4 hover:underline focus-visible:underline"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
