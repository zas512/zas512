import { RevealText } from "@/components/reveal-text";
import { WorkProjectCard } from "@/components/work-project-card";
import { hiringProjects } from "@/lib/portfolio";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function FeaturedWork() {
  return (
    <section id="work" aria-labelledby="selected-work" className="scroll-mt-24">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <h2 id="selected-work" data-scroll-reveal="" className="nd-heading-l text-foreground">
          <RevealText text="Selected work" />
        </h2>
        <Link
          href="/work"
          className="portfolio-action liquid-control border text-foreground"
        >
          All projects <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
      <div data-reveal-grid="" className="grid gap-4 md:grid-cols-3 md:gap-5">
        {hiringProjects.map((project) => (
          <WorkProjectCard key={project.slug} project={project} heading="h3" reveal />
        ))}
      </div>
    </section>
  );
}
