import { ProjectPreview } from "@/components/project-preview";
import { TerminalProjectPreview } from "@/components/terminal-project-preview";
import type { Project } from "@/lib/data";
import { projectNotes } from "@/lib/portfolio";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useId } from "react";
import styles from "./scroll-reveal.module.css";

export function WorkProjectCard({
  project,
  heading: Heading = "h2",
  reveal = false,
}: Readonly<{ project: Project; heading?: "h2" | "h3"; reveal?: boolean }>) {
  const notes = projectNotes[project.slug];
  const labelId = useId();
  return (
    <article
      className={reveal ? `min-w-0 ${styles.card}` : "min-w-0"}
      data-scroll-reveal={reveal ? "card" : undefined}
    >
      <Link
        href={`/work/${project.slug}`}
        aria-labelledby={labelId}
        data-sound="open"
        className="group liquid-panel flex h-full flex-col overflow-hidden rounded-2xl border transition-colors hover:border-accent/55 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <div data-project-card-preview="" className="relative aspect-[2.35] overflow-hidden border-b border-border">
          <ProjectPreview
            image={project.image}
            title={project.title}
            flow={notes?.flow}
            tags={project.tags}
          />
          <TerminalProjectPreview slug={project.slug} />
        </div>
        <div className="flex flex-1 flex-col p-5" data-project-card-copy>
          <Heading id={labelId} className="font-display text-2xl leading-tight text-foreground">
            {project.title}
          </Heading>
          <p className="mt-1 text-xs text-foreground-muted">
            {project.tags[0]} · {project.year}
          </p>
          <p className="mt-2 mb-4 text-sm leading-relaxed text-foreground-muted">
            {notes?.result ?? project.tagline}
          </p>
          <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-accent">
            Read case study{" "}
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            />
          </span>
        </div>
      </Link>
    </article>
  );
}
