import { JsonLd } from "@/components/json-ld";
import { ProjectPreview } from "@/components/project-preview";
import { ScrollReveal } from "@/components/scroll-reveal";
import reveal from "@/components/scroll-reveal.module.css";
import { projects, profile, type Project } from "@/lib/data";
import { projectNotes } from "@/lib/portfolio";
import { absoluteUrl, pageMetadata, personId, projectPath } from "@/lib/site-seo";
import { AlertCircle, ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiGithub } from "react-icons/si";
import styles from "../work.module.css";

function isVideoUrl(url: string) {
  if (!url) {
    return false;
  }

  const normalized = url.toLowerCase();
  return (
    normalized.endsWith(".mp4") ||
    normalized.endsWith(".webm") ||
    normalized.endsWith(".ogg") ||
    normalized.includes("/video/upload/")
  );
}

function projectStatus(project: Project) {
  return project.gitHubRepo === "private" || project.githubUrl === "private"
    ? "Proprietary"
    : "Public";
}

function projectRepoHref(project: Project) {
  if (project.githubUrl === "private" || project.gitHubRepo === "private") {
    return undefined;
  }

  return project.githubUrl;
}

function ProjectCaseStudy({
  project: p
}: Readonly<{ project: Project }>) {
  const notes = projectNotes[p.slug];
  const repoHref = projectRepoHref(p);
  const isPrivateRepo = projectStatus(p) === "Proprietary";
  const flow =
    notes?.flow ??
    (p.slug === "adaptive-voice-dialer"
      ? (["CRM embed", "WebRTC dialer", "Asterisk routing"] as const)
      : undefined);
  const hasPreview = Boolean(flow || p.image);

  return (
    <main
      id="case-study"
      className="mx-auto max-w-7xl px-5 pt-28 pb-20 sm:px-6 md:pt-32 lg:px-8"
    >
      <ScrollReveal key={p.slug} scopeId="case-study" />
      <Link
        href="/work"
        data-sound="back"
        className="portfolio-action liquid-control group mb-5 border text-foreground"
      >
        <ArrowLeft
          aria-hidden="true"
          className="size-4 motion-safe:transition-transform motion-safe:group-hover:-translate-x-0.5"
        />
        All work
      </Link>

      <header
        className={`liquid-panel ${styles.caseHero} rounded-3xl border p-6 sm:p-9 lg:p-11`}
      >
        <div
          className={
            hasPreview
              ? "grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10"
              : ""
          }
        >
          <div className="min-w-0">
            <h1 className="nd-heading-xl text-balance text-foreground">
              {p.title}
            </h1>
            <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-foreground-muted">
              {p.tagline}
            </p>
            <p className="mt-2 text-sm text-foreground-muted">
              Case study by{" "}
              <Link href="/" className="text-accent hover:underline">
                {profile.name}
              </Link>
            </p>
            <ul
              aria-label="Project categories"
              className="mt-5 flex list-none flex-wrap gap-2"
            >
              {p.tags.map((tag) => (
                <li
                  key={tag}
                  className="liquid-chip rounded-full border px-3 py-1 text-xs text-foreground-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-2.5">
              {p.liveUrl && (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="portfolio-action liquid-control liquid-bright border"
                >
                  Live project{" "}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              )}
              {repoHref && (
                <a
                  href={repoHref}
                  target="_blank"
                  rel="noreferrer"
                  className="portfolio-action liquid-control border text-foreground"
                >
                  <SiGithub aria-hidden="true" className="size-4" /> Source
                </a>
              )}
              {!!p.gallery?.length && (
                <a
                  href="#project-gallery"
                  className="portfolio-action liquid-control border text-foreground"
                >
                  Gallery <ArrowDown aria-hidden="true" className="size-4" />
                </a>
              )}
            </div>
          </div>
          {hasPreview && (
            <figure
              className={`${styles.caseMedia} aspect-16/10 min-w-0 rounded-2xl border border-white/15`}
            >
              <ProjectPreview
                key={p.slug}
                image={p.image}
                title={p.title}
                flow={flow}
                tags={p.tags}
              />
            </figure>
          )}
        </div>
        <dl className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-white/15 pt-6 sm:grid-cols-4">
          {[
            ["Year", p.year],
            ["Client", p.client],
            ["Role", p.role],
            ["Status", projectStatus(p)]
          ].map(([label, value]) => (
            <div key={label} className="min-w-0">
              <dt className="text-xs text-foreground-muted">{label}</dt>
              <dd className="mt-1.5 text-sm font-medium text-foreground sm:text-base">
                {value || "Not listed"}
              </dd>
            </div>
          ))}
        </dl>
      </header>

      {notes && (
        <section
          aria-label="Case study at a glance"
          className="liquid-panel mt-8 grid gap-5 rounded-2xl border p-5 sm:grid-cols-3 sm:p-6"
        >
          {[
            ["My role", p.role],
            ["What I built", notes.contribution],
            ["Result", notes.result]
          ].map(([label, value]) => (
            <div key={label}>
              <h2 className="font-mono text-xs tracking-wider text-accent uppercase">
                {label}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-foreground">
                {value}
              </p>
            </div>
          ))}
        </section>
      )}

      {isPrivateRepo && (
        <p className="mt-4 text-sm text-foreground-muted">
          Proprietary project. Source code and private client materials are not
          shared.
        </p>
      )}
      {p.video && (
        <video
          src={p.video}
          aria-label={`${p.title} product demo`}
          controls
          preload="none"
          playsInline
          className="mt-6 w-full rounded-2xl border border-border"
        >
          <track
            kind="captions"
            src="data:text/vtt,WEBVTT%0A%0A"
            srcLang="en"
            label="English"
          />
        </video>
      )}

      <div
        data-scroll-reveal="card"
        className={`${reveal.card} mt-14 grid gap-6 sm:mt-20 md:grid-cols-5 md:gap-12`}
      >
        <div className="md:col-span-2">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
            Overview
          </p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl">The brief</h2>
        </div>
        <div className="space-y-6 md:col-span-3">
          <p className="text-lg leading-relaxed text-foreground/90">
            {p.description || "No description provided."}
          </p>
          {p.problem && (
            <div className="liquid-panel rounded-2xl border p-6 shadow-sm">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                <AlertCircle className="size-4" /> The Challenge
              </div>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {p.problem}
              </p>
            </div>
          )}
        </div>
      </div>

      {p.features && p.features.length > 0 && (
        <div className="mt-14 grid gap-6 border-t border-border pt-10 sm:mt-20 sm:pt-16 md:grid-cols-5 md:gap-12">
          <div className="md:col-span-2">
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
              Features
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">
              What we shipped
            </h2>
          </div>
          <ul className="divide-y divide-border/40 md:col-span-3">
            {p.features.map((feature, index) => (
              <li
                key={feature}
                className="flex items-start gap-4 py-4 text-base text-foreground/90"
              >
                <span className="mt-0.5 font-mono text-xs text-muted-foreground">
                  0{index + 1}
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {p.stack && p.stack.length > 0 && (
        <div className="mt-14 border-t border-border pt-10 sm:mt-20 sm:pt-16">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
            Tech Stack
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {p.stack.map((stackItem) => (
              <span
                key={stackItem}
                className="liquid-chip rounded-full border px-4 py-2 text-xs font-mono text-foreground/90 transition duration-300 hover:border-primary/40 hover:bg-secondary/60"
              >
                {stackItem}
              </span>
            ))}
          </div>
        </div>
      )}

      {p.metrics && p.metrics.length > 0 && (
        <div className="mt-14 space-y-6 border-t border-border pt-10 sm:mt-20 sm:pt-16">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
            Impact & Performance
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {p.metrics.map((metric) => (
              <div
                key={metric.label}
                className="liquid-panel rounded-2xl border p-6 transition duration-300 hover:scale-[1.02]"
              >
                <div className="font-display text-4xl text-foreground md:text-5xl">
                  {metric.value}
                </div>
                <div className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {p.gallery && p.gallery.length > 0 && (
        <div
          id="project-gallery"
          className="mt-14 scroll-mt-24 space-y-6 border-t border-border pt-10 sm:mt-20 sm:pt-16"
        >
          <h2 className="nd-heading-l text-foreground">Project gallery</h2>
          <div data-reveal-grid="" className="grid gap-5 md:grid-cols-2">
            {p.gallery.map((src, i) => (
              <div
                key={src}
                data-scroll-reveal="card"
                className={`${reveal.card} liquid-panel overflow-hidden rounded-2xl border shadow-md`}
              >
                {isVideoUrl(src) ? (
                  <video
                    src={src}
                    aria-label={`${p.title} product demo`}
                    controls
                    preload="none"
                    playsInline
                    className="aspect-video w-full object-contain"
                  >
                    <track
                      kind="captions"
                      src={`${src}.vtt`}
                      srcLang="en"
                      label="English"
                    />
                  </video>
                ) : (
                  <div className="relative aspect-video">
                    <ProjectPreview
                      image={src}
                      title={p.title}
                      alt={`${p.title} screenshot ${i + 1}`}
                      tags={p.tags}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <footer
        data-scroll-reveal="card"
        className={`${reveal.card} liquid-panel ${styles.indexIntro} mt-20 flex flex-wrap items-center justify-between gap-5 rounded-3xl border p-6 sm:p-8`}
      >
        <div>
          <p className="text-sm text-foreground-muted">Keep exploring</p>
          <p className="mt-1 font-display text-2xl text-foreground">
            More case studies
          </p>
        </div>
        <Link
          href="/work"
          className="portfolio-action liquid-control liquid-bright border"
        >
          See all work <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </footer>
    </main>
  );
}

type ProjectPageProps = Readonly<{ params: Promise<{ id: string }> }>;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ id: slug }));
}

async function getProject(params: ProjectPageProps["params"]) {
  const { id } = await params;
  const project = projects.find((entry) => entry.slug === id);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const project = await getProject(params);
  return pageMetadata({
    title: `${project.title} Case Study | ${profile.name}`,
    description: project.tagline,
    path: projectPath(project.slug),
    image: project.image,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProject(params);
  const url = absoluteUrl(projectPath(project.slug));
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              "@id": `${url}#case-study`,
              headline: project.title,
              description: project.tagline,
              url,
              mainEntityOfPage: url,
              author: {
                "@type": "Person",
                "@id": personId,
                name: profile.name,
                url: absoluteUrl("/"),
              },
              image: project.image ? absoluteUrl(project.image) : undefined,
              keywords: project.tags,
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Work", item: absoluteUrl("/work") },
                { "@type": "ListItem", position: 2, name: project.title, item: url },
              ],
            },
          ],
        }}
      />
      <ProjectCaseStudy project={project} />
    </>
  );
}
