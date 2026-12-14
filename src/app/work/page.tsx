import { JsonLd } from "@/components/json-ld";
import { ScrollReveal } from "@/components/scroll-reveal";
import { WorkArchive } from "@/components/work-archive";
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
const orderedProjects = [
  ...hiringProjects,
  ...projects.filter((project) => !selected.has(project.slug)),
];
const projectCollection = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Software case studies by Zain Ali",
  url: absoluteUrl("/work"),
  mainEntity: {
    "@type": "ItemList",
    itemListElement: orderedProjects.map((project, index) => ({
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
        <a href="#selected-projects" className="portfolio-action liquid-control liquid-bright border">
          Browse work <ArrowDown aria-hidden="true" className="size-4" />
        </a>
      </header>

      <ScrollReveal scopeId="selected-projects" />
      <section id="selected-projects" aria-labelledby="selected-projects-title" className="mt-11 scroll-mt-24 sm:mt-16">
        <h2 id="selected-projects-title" className="nd-heading-l mb-5 text-foreground">Selected Work</h2>
        <WorkArchive
          className={styles.indexGrid}
          projects={orderedProjects.map((project) => ({
            slug: project.slug,
            title: project.title,
            tags: project.tags,
            year: project.year,
            stack: project.stack,
            card: <WorkProjectCard project={project} heading="h3" reveal />,
          }))}
        />
      </section>
      <footer className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 sm:mt-20">
        <p className="font-display text-2xl text-foreground">Have a project in mind?</p>
        <Link href="/#contact" className="portfolio-action liquid-control liquid-bright border">
          Get in touch <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </footer>
    </main>
  );
}
