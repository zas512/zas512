import { WorkProjectCard } from "@/components/work-project-card";
import { profile, projects } from "@/lib/data";
import { hiringProjects } from "@/lib/portfolio";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Work | Zain Ali" };

const selected = new Set(hiringProjects.map((project) => project.slug));
const ordered = [
  ...hiringProjects,
  ...projects.filter((project) => !selected.has(project.slug)),
];

export default function WorkPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 pt-28 pb-20 sm:px-6 md:pt-32 lg:px-8">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-5 md:mb-10">
        <div>
          <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
            Portfolio · {ordered.length} projects
          </p>
          <h1 className="mt-3 font-display text-4xl tracking-tight sm:text-6xl">
            Projects
          </h1>
          <p className="mt-4 max-w-xl leading-relaxed text-foreground-muted">
            Full-stack products, AI tools, and real-time systems. Each case
            study covers the problem, the build, and the outcome.
          </p>
        </div>
        <a
          href={`mailto:${profile.email}`}
          className="portfolio-action border border-border-strong text-foreground hover:border-accent"
        >
          Get in touch
        </a>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {ordered.map((project) => (
          <WorkProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </main>
  );
}
