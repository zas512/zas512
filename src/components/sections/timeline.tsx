import { RevealText } from "@/components/reveal-text";
import reveal from "@/components/scroll-reveal.module.css";
import { experience } from "@/lib/data";

export function Timeline() {
  return (
    <section
      aria-labelledby="experience-heading"
      className="relative scroll-mt-24"
      id="experience"
    >
      <div>
        <div className="max-w-2xl">
          <h2 id="experience-heading" data-scroll-reveal="" className="nd-heading-l text-foreground">
            <RevealText text="A track record of" />{" "}
            <span className="font-light"><RevealText text="shipping systems." /></span>
          </h2>
          <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-foreground-muted">
            Building production software, developer tooling, and real-time
            infrastructure at CCRIPT Agency and beyond.
          </p>
        </div>

        <ol aria-label="Work history" className="mt-12 list-none md:mt-16">
          {experience.map((item, index) => (
            <Row key={item.company} item={item} isLatest={index === 0} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function Row({
  item,
  isLatest,
}: Readonly<{ item: (typeof experience)[number]; isLatest: boolean }>) {
  return (
    <li data-scroll-reveal="" className={`relative grid min-w-0 gap-3 pl-7 not-last:pb-9 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-8 md:pl-8 md:not-last:pb-12 ${reveal.timelineRow}`}>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-3.5 bottom-0 left-1.5 w-px bg-border-strong ${reveal.timelineLine}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2 left-1.5 size-2.5 -translate-x-1/2 rounded-full ring-4 ring-background ${isLatest ? "bg-accent" : "bg-foreground-subtle"}`}
      />

      <div className="pt-0.5">
        <p
          className={`font-mono text-xs leading-6 ${isLatest ? "text-accent" : "text-foreground-muted"}`}
        >
          {item.period.replace(" - ", " – ")}
        </p>
        <p className="text-sm leading-6 text-foreground-muted">
          {item.location}
        </p>
      </div>

      <div
        className={`${reveal.timelineCard} liquid-panel min-w-0 rounded-2xl border p-5 sm:p-6 lg:p-8 ${isLatest ? "border-border-strong bg-surface-elevated" : "border-border bg-surface"}`}
      >
        <p className="text-sm font-medium text-foreground-muted">
          {item.company}
        </p>
        <h3 className="mt-1 text-pretty font-display text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
          {item.role}
        </h3>
        <p className="mt-3 max-w-[70ch] text-sm leading-relaxed text-foreground-muted sm:text-base">
          {item.summary}
        </p>

        <div className="mt-5 border-t border-border pt-4">
          <p className="text-sm font-medium text-foreground">Selected work</p>
          <ul
            className={`mt-2 text-sm leading-relaxed text-foreground-muted ${isLatest ? "grid gap-x-6 gap-y-2 lg:grid-cols-2" : "flex flex-wrap gap-x-5 gap-y-1.5"}`}
          >
            {item.achievements.map((achievement) => {
              const [name, ...detail] = achievement.split(": ");
              return (
                <li
                  key={achievement}
                  className="flex min-w-0 items-start gap-2.5"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.6em] size-1 shrink-0 rounded-full bg-foreground-subtle"
                  />
                  <span>
                    {isLatest ? (
                      <>
                        <strong className="font-medium text-foreground">
                          {name}
                        </strong>
                        {detail.length > 0 && (
                          <span>: {detail.join(": ")}</span>
                        )}
                      </>
                    ) : (
                      name
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <ul
          aria-label="Technologies used"
          className="mt-5 flex flex-wrap gap-1.5"
        >
          {item.stack.map((name) => (
            <li
              key={name}
              className="liquid-chip rounded-md border border-border px-2.5 py-1 text-xs text-foreground-muted"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
