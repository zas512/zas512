import { JsonLd } from "@/components/json-ld";
import { ProjectPreview } from "@/components/project-preview";
import { ScrollReveal } from "@/components/scroll-reveal";
import reveal from "@/components/scroll-reveal.module.css";
import { projects, profile, type Project } from "@/lib/data";
import { projectNotes } from "@/lib/portfolio";
import { absoluteUrl, pageMetadata, personId, projectPath } from "@/lib/site-seo";
import { ArrowUpRight, ChevronDown, ChevronRight } from "lucide-react";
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
  const sections = [
    { id: "project-brief", label: "The brief", visible: true },
    { id: "project-delivery", label: "What shipped", visible: !!p.features?.length },
    { id: "project-impact", label: "Impact", visible: !!p.metrics?.length },
    { id: "project-gallery", label: "Gallery", visible: !!p.gallery?.length },
  ].filter(({ visible }) => visible);

  return (
    <main
      id="case-study"
      className="mx-auto max-w-7xl px-5 pt-28 pb-20 sm:px-6 md:pt-32 lg:px-8"
    >
      <ScrollReveal key={p.slug} scopeId="case-study" />
      <nav aria-label="Breadcrumb" className="mb-5">
        <ol className="flex list-none flex-wrap items-center gap-x-2 text-sm text-foreground-muted">
          <li><Link href="/" className="inline-flex min-h-11 items-center hover:underline">Home</Link></li>
          <li className="flex items-center gap-2">
            <ChevronRight aria-hidden="true" className="size-3.5" />
            <Link href="/work" data-sound="back" className="inline-flex min-h-11 items-center hover:underline">Work</Link>
          </li>
          <li aria-current="page" className="flex min-h-11 min-w-0 items-center gap-2 text-foreground">
            <ChevronRight aria-hidden="true" className="size-3.5 shrink-0 text-foreground-muted" />
            <span>{p.title}</span>
          </li>
        </ol>
      </nav>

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
          className="liquid-panel mt-6 grid gap-5 rounded-2xl border p-5 sm:grid-cols-2 sm:gap-8 sm:p-6"
        >
          <div>
            <h2 className="text-sm font-semibold text-foreground">My contribution</h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{notes.contribution}</p>
          </div>
          <div className="border-t border-border pt-5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-8">
            <h2 className="text-sm font-semibold text-accent">Outcome</h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground">{notes.result}</p>
          </div>
        </section>
      )}

      {isPrivateRepo && (
        <p className="mt-4 text-sm text-foreground-muted">
          Proprietary project. Source code and private client materials are not
          shared.
        </p>
      )}
      {sections.length > 1 && (
        <nav aria-label="In this case study" className="mt-6 border-y border-border">
          <ul className="flex list-none flex-wrap items-center gap-x-5 gap-y-1 px-1 sm:gap-x-7">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className="inline-flex min-h-11 items-center rounded-sm text-sm font-medium text-foreground-muted underline-offset-4 hover:text-accent hover:underline focus-visible:outline-2 focus-visible:outline-accent">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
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
        id="project-brief"
        data-scroll-reveal="card"
        className={`${reveal.card} mt-14 grid scroll-mt-24 gap-6 sm:mt-20 md:grid-cols-5 md:gap-12`}
      >
        <div className="md:col-span-2">
          <h2 className="font-display text-3xl md:text-4xl">The brief</h2>
        </div>
        <div className="space-y-6 md:col-span-3">
          <p className="text-lg leading-relaxed text-foreground/90">
            {p.description || "No description provided."}
          </p>
          {p.problem && (
            <div className="border-t border-border pt-5">
              <h3 className="text-sm font-semibold text-foreground">The challenge</h3>
              <p className="mt-2 text-base leading-relaxed text-foreground-muted">
                {p.problem}
              </p>
            </div>
          )}
        </div>
      </div>

      {p.features && p.features.length > 0 && (
        <div id="project-delivery" className="mt-14 grid scroll-mt-24 gap-6 border-t border-border pt-10 sm:mt-20 sm:pt-16 md:grid-cols-5 md:gap-12">
          <div className="md:col-span-2">
            <h2 className="font-display text-3xl md:text-4xl">
              What we shipped
            </h2>
          </div>
          <ul className="divide-y divide-border/40 md:col-span-3">
            {p.features.map((feature) => (
              <li
                key={feature}
                className="py-4 text-base text-foreground/90 first:pt-0"
              >
                {feature}
              </li>
            ))}
          </ul>
        </div>
      )}

      {p.stack && p.stack.length > 0 && (
        <details className="group mt-10 rounded-xl border border-border">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-4 py-2 text-sm font-medium text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
            Tech stack
            <ChevronDown aria-hidden="true" className="size-4 text-accent group-open:rotate-180" />
          </summary>
          <ul className="flex list-none flex-wrap gap-2.5 px-4 pb-4 pt-2">
            {p.stack.map((stackItem) => (
              <li
                key={stackItem}
                className="liquid-chip rounded-full border px-3 py-1.5 text-xs text-foreground/90"
              >
                {stackItem}
              </li>
            ))}
          </ul>
        </details>
      )}

      {p.metrics && p.metrics.length > 0 && (
        <div id="project-impact" className="mt-14 scroll-mt-24 space-y-6 border-t border-border pt-10 sm:mt-20 sm:pt-16">
          <h2 className="font-display text-3xl md:text-4xl">
            Impact & Performance
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {p.metrics.map((metric) => (
              <div
                key={metric.label}
                className="liquid-panel rounded-2xl border p-6"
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
        <p className="font-display text-2xl text-foreground">Working on something similar?</p>
        <div className="flex flex-wrap items-center gap-2">
          <Link href="/#contact" className="portfolio-action liquid-control liquid-bright border">
            Get in touch <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
          <Link href="/work" className="portfolio-action liquid-control border text-foreground">
            All projects
          </Link>
        </div>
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
                { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
                { "@type": "ListItem", position: 2, name: "Work", item: absoluteUrl("/work") },
                { "@type": "ListItem", position: 3, name: project.title, item: url },
              ],
            },
          ],
        }}
      />
      <ProjectCaseStudy project={project} />
    </>
  );
}
