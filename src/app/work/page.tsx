import { ScrollReveal } from "@/components/scroll-reveal";
import { WorkProjectCard } from "@/components/work-project-card";
import { profile, projects } from "@/lib/data";
import { hiringProjects } from "@/lib/portfolio";
import { ArrowDown, Mail } from "lucide-react";
import type { Metadata } from "next";
import styles from "./work.module.css";

export const metadata: Metadata = { title: "Work | Zain Ali" };

const selected = new Set(hiringProjects.map((project) => project.slug));
const archive = projects.filter((project) => !selected.has(project.slug));
const groups = [
  { id: "selected-projects", title: "Selected case studies", entries: hiringProjects },
  { id: "more-projects", title: "More projects", entries: archive },
];

export default function WorkPage() {
  return (
    <main id="work-page" className="mx-auto max-w-7xl px-5 pt-28 pb-20 sm:px-6 md:pt-32 lg:px-8">
      <header className={`liquid-panel ${styles.indexIntro} flex flex-wrap items-end justify-between gap-6 rounded-3xl border p-6 sm:p-9 lg:p-12`}>
        <div>
          <h1 className="nd-heading-xl text-foreground">Projects</h1>
          <p className="mt-4 max-w-[52ch] leading-relaxed text-foreground-muted sm:text-lg">
            Full-stack products, AI tools, and real-time systems. Each case study
            covers the problem, the build, and the outcome.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href="#selected-projects" className="portfolio-action liquid-control liquid-bright border">
            Browse work <ArrowDown aria-hidden="true" className="size-4" />
          </a>
          <a href={`mailto:${profile.email}`} className="portfolio-action liquid-control border text-foreground">
            <Mail aria-hidden="true" className="size-4" /> Get in touch
          </a>
        </div>
      </header>

      <ScrollReveal scopeId="work-page" />
      {groups.map(({ id, title, entries }) => entries.length > 0 && (
        <section key={id} id={id} aria-labelledby={`${id}-title`} className="mt-11 scroll-mt-24 sm:mt-16">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 id={`${id}-title`} className="nd-heading-l text-foreground">{title}</h2>
            <span className="liquid-chip shrink-0 rounded-full border px-3 py-1 text-xs text-foreground-muted">
              {entries.length} projects
            </span>
          </div>
          <div data-reveal-grid="" className={`${styles.indexGrid} grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5`}>
            {entries.map((project) => (
              <WorkProjectCard key={project.slug} project={project} heading="h3" reveal />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
