import { JsonLd } from "@/components/json-ld";
import { ScrollReveal } from "@/components/scroll-reveal";
import { WorkProjectCard } from "@/components/work-project-card";
import { projects } from "@/lib/data";
import { hiringProjects } from "@/lib/portfolio";
import { absoluteUrl, pageMetadata, projectPath } from "@/lib/site-seo";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import styles from "./work.module.css";

export const metadata = pageMetadata({
  title: "Full-Stack AI & Software Case Studies | Zain Ali",
  description:
    "Explore Zain Ali’s software case studies covering voice AI, SaaS workflows, engineering decisions, and what shipped.",
  path: "/work",
});

const selected = new Set(hiringProjects.map((project) => project.slug));
const archive = projects.filter((project) => !selected.has(project.slug));
const projectCollection = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Software case studies by Zain Ali",
  url: absoluteUrl("/work"),
  mainEntity: {
    "@type": "ItemList",
    itemListElement: [...hiringProjects, ...archive].map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      url: absoluteUrl(projectPath(project.slug)),
    })),
  },
};

export default function WorkPage() {
  return (
    <main id="work-page" className="mx-auto max-w-7xl px-5 pt-28 pb-20 sm:px-6 md:pt-32 lg:px-8">
      <JsonLd data={projectCollection} />
      <header className={`liquid-panel ${styles.indexIntro} flex flex-wrap items-end justify-between gap-6 rounded-3xl border p-6 sm:p-9 lg:p-12`}>
        <div>
          <h1 className="nd-heading-xl text-foreground">Projects</h1>
          <p className="mt-4 max-w-[52ch] leading-relaxed text-foreground-muted sm:text-lg">
            Full-stack products, AI tools, and real-time systems. Each case study
            covers the problem, the build, and the outcome.
          </p>
        </div>
        <nav aria-label="Project lists" className="flex flex-wrap gap-2">
          <a href="#selected-projects" className="portfolio-action liquid-control liquid-bright border">
            Selected case studies <ArrowDown aria-hidden="true" className="size-4" />
          </a>
          {archive.length > 0 && (
            <a href="#more-projects" className="portfolio-action liquid-control border text-foreground">
              Project archive <ArrowDown aria-hidden="true" className="size-4" />
            </a>
          )}
        </nav>
      </header>

      <ScrollReveal scopeId="work-page" />
      {hiringProjects.length > 0 && (
        <section id="selected-projects" aria-labelledby="selected-projects-title" className="mt-11 scroll-mt-24 sm:mt-16">
          <h2 id="selected-projects-title" className="nd-heading-l mb-5 text-foreground">Selected case studies</h2>
          <div data-reveal-grid="" className={`${styles.indexGrid} grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5`}>
            {hiringProjects.map((project) => (
              <WorkProjectCard key={project.slug} project={project} heading="h3" reveal />
            ))}
          </div>
        </section>
      )}
      {archive.length > 0 && (
        <section id="more-projects" aria-labelledby="more-projects-title" className="mt-14 scroll-mt-24 sm:mt-20">
          <h2 id="more-projects-title" className="nd-heading-l mb-5 text-foreground">Project archive</h2>
          <ul className="liquid-panel grid list-none gap-x-8 rounded-2xl border px-4 py-2 sm:px-6 md:grid-cols-2">
            {archive.map((project) => (
              <li key={project.slug} className="min-w-0 border-b border-border">
                <Link
                  href={projectPath(project.slug)}
                  data-sound="open"
                  className="group flex min-h-16 items-center justify-between gap-3 rounded-md px-2 py-3 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-accent hover:bg-accent-soft"
                >
                  <div className="min-w-0">
                    <h3 className="text-base font-medium text-foreground group-hover:text-accent">{project.title}</h3>
                    <p className="mt-0.5 text-xs text-foreground-muted">{project.tags[0]} · {project.year}</p>
                  </div>
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-accent" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <footer className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 sm:mt-20">
        <p className="font-display text-2xl text-foreground">Have a project in mind?</p>
        <Link href="/#contact" className="portfolio-action liquid-control liquid-bright border">
          Get in touch <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </footer>
    </main>
  );
}
