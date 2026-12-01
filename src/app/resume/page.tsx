import { experience, profile } from "@/lib/data";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Résumé | Zain Ali" };

export default function ResumePage() {
  return (
    <main className="portfolio-resume mx-auto max-w-4xl px-5 pt-28 pb-16 sm:px-8 md:pt-32">
      <header className="border-b border-border pb-8">
        <p className="font-mono text-xs tracking-widest text-accent uppercase">
          Résumé
        </p>
        <h1 className="mt-2 font-display text-5xl tracking-tight">
          {profile.name}
        </h1>
        <p className="mt-3 text-lg text-foreground-muted">
          Full-stack engineer · Pakistan · Remote
        </p>
        <p className="mt-4 max-w-2xl leading-relaxed text-foreground-muted">
          Full-stack development across React, Next.js, Node.js, and Python,
          with experience in AI products, real-time communications, and SaaS.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="portfolio-action border border-border-strong hover:border-accent"
          >
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/zas512"
            className="portfolio-action border border-border-strong hover:border-accent"
          >
            LinkedIn
          </a>
          <Link
            href="/work"
            className="portfolio-action border border-border-strong hover:border-accent"
          >
            View work
          </Link>
        </div>
      </header>
      <section aria-labelledby="resume-experience" className="mt-8">
        <h2 id="resume-experience" className="font-display text-3xl">
          Experience
        </h2>
        <div className="mt-4 divide-y divide-border">
          {experience.map((job) => (
            <article key={job.company} className="py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-lg font-semibold">
                  {job.role.replace(/\uFFFD/g, " · ")} · {job.company}
                </h3>
                <p className="text-sm text-foreground-muted">{job.period}</p>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                {job.summary}
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed">
                {job.achievements.slice(0, 3).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
