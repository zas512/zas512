import Unicorn from "@/components/Unicorn";
import { profile } from "@/lib/data";
import { ArrowDown, FileText, Mail } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden border-b border-border pt-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,#07342f_0%,transparent_58%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden opacity-35 md:block motion-reduce:hidden"
      >
        <Unicorn src="/src/img/index/hero-bg.json" />
      </div>
      <div className="mx-auto max-w-7xl px-5 pt-12 pb-10 sm:px-6 md:pt-20 md:pb-16 lg:px-8">
        <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
          Pakistan · Open to remote roles
        </p>
        <h1
          id="hero-title"
          className="mt-4 text-4xl leading-[1.04] font-medium tracking-[-0.055em] text-foreground sm:text-6xl lg:text-7xl"
        >
          {profile.name}
          <span className="mt-1 block font-light">Full-stack engineer</span>
        </h1>
        <p className="mt-5 max-w-[34rem] text-base leading-relaxed text-foreground-muted md:text-lg">
          I build React and Next.js apps, Python APIs, and real-time voice
          systems.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-2.5">
          <a
            href="#work"
            className="portfolio-action bg-foreground text-background hover:opacity-85"
          >
            Selected work <ArrowDown aria-hidden="true" className="size-4" />
          </a>
          <Link
            href="/resume"
            className="portfolio-action border border-border-strong text-foreground hover:border-accent"
          >
            Résumé <FileText aria-hidden="true" className="size-4" />
          </Link>
          <a
            href={`mailto:${profile.email}`}
            className="portfolio-action border border-border-strong text-foreground hover:border-accent"
          >
            Email <Mail aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
