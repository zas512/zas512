"use client";

import type { Project } from "@/lib/data";
import { Search } from "lucide-react";
import { Fragment, type ReactNode, useEffect, useRef, useState } from "react";

type ArchiveProject = Pick<Project, "slug" | "title" | "tags" | "year" | "stack"> & {
  card: ReactNode;
};

export function WorkArchive({
  className,
  projects,
}: Readonly<{ className: string; projects: ArchiveProject[] }>) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (window.location.hash === "#archive-search") {
      input.current?.focus();
    }
  }, []);
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = projects.filter(({ title, tags, year, stack }) => {
    const keywords = [title, ...tags, year, ...stack].join(" ").toLowerCase();
    return terms.every((term) => keywords.includes(term));
  });

  function clearSearch() {
    setQuery("");
    input.current?.focus();
  }

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <label className="relative block w-full max-w-sm">
          <span className="sr-only">Search projects</span>
          <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-foreground-muted" />
          <input
            id="archive-search"
            ref={input}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Title, topic, or technology"
            className="min-h-11 w-full scroll-mt-24 rounded-lg border border-border bg-surface py-2 pr-3 pl-9 text-base text-foreground placeholder:text-foreground-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          />
        </label>
        <span role="status" className="text-sm text-foreground-muted">
          {terms.length > 0 ? `${matches.length} of ${projects.length}` : projects.length} projects
        </span>
      </div>
      {matches.length > 0 ? (
        <div data-reveal-grid="" className={`${className} grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5`}>
          {matches.map(({ slug, card }) => (
            <Fragment key={slug}>{card}</Fragment>
          ))}
        </div>
      ) : (
        <div className="liquid-panel rounded-2xl border p-6">
          <p className="font-medium text-foreground">No projects match your search.</p>
          <p className="mt-1 text-sm text-foreground-muted">Try a project title, topic, or technology.</p>
          <button type="button" onClick={clearSearch} className="portfolio-action liquid-control mt-4 border">
            Clear search
          </button>
        </div>
      )}
    </>
  );
}
