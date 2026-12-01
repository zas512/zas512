import { WorkProjectCard } from "@/components/work-project-card";
import { hiringProjects } from "@/lib/portfolio";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function FeaturedWork() {
  return (
    <section
      id="work"
      aria-labelledby="selected-work"
      className="scroll-mt-20 border-b border-border pt-10 pb-14 md:pt-12 md:pb-20"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
            Portfolio
          </p>
          <h2
            id="selected-work"
            className="mt-2 font-display text-3xl tracking-tight sm:text-4xl"
          >
            Selected work
          </h2>
        </div>
        <Link
          href="/work"
          className="portfolio-action border border-border-strong text-foreground hover:border-accent"
        >
          All projects <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-3 md:gap-5">
        {hiringProjects.map((project) => (
          <WorkProjectCard key={project.slug} project={project} heading="h3" />
        ))}
      </div>
    </section>
  );
}
