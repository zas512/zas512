"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useMemo, useState, type KeyboardEvent } from "react";
import reveal from "../scroll-reveal.module.css";
import styles from "./github-activity.module.css";

const HANDLE = "zas512";
const PROFILE = `https://github.com/${HANDLE}`;
const feed = `https://github-contributions-api.jogruber.de/v4/${HANDLE}?y=last`;
const levels = [0, 1, 2, 3, 4] as const;
const dateFormat = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});
const monthFormat = new Intl.DateTimeFormat("en", {
  month: "short",
  timeZone: "UTC",
});
const numberFormat = new Intl.NumberFormat("en");
const DAY = 86400000;

type Day = { date: string; count: number; level: number };
type Week = {
  key: string;
  label: string;
  newMonth: boolean;
  days: (Day | null)[];
};

function makeCalendar(payload: unknown) {
  if (
    !payload ||
    typeof payload !== "object" ||
    !("contributions" in payload) ||
    !Array.isArray(payload.contributions)
  ) {
    throw new Error("Missing contributions");
  }
  const days = new Map<number, Day>();
  for (const day of payload.contributions) {
    if (
      typeof day?.date !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(day.date) ||
      !Number.isInteger(day.count) ||
      day.count < 0 ||
      !levels.includes(day.level)
    )
      continue;
    const date = Date.parse(day.date);
    if (Number.isFinite(date)) days.set(date, day);
  }
  const dates = [...days.keys()].sort((a, b) => a - b);
  const first = dates[0];
  const last = dates.at(-1);
  if (first === undefined || last === undefined || last - first > 370 * DAY) {
    throw new Error("Invalid contribution dates");
  }
  const start = first - new Date(first).getUTCDay() * DAY;
  const weeks: Week[] = [];
  let previousMonth: string | undefined;
  for (let week = start; week <= last; week += 7 * DAY) {
    const label = monthFormat.format(Math.max(first, week));
    weeks.push({
      key: new Date(week).toISOString(),
      label,
      newMonth: label !== previousMonth,
      days: Array.from(
        { length: 7 },
        (_, weekday) => days.get(week + weekday * DAY) ?? null,
      ),
    });
    previousMonth = label;
  }
  const total = [...days.values()].reduce((sum, day) => sum + day.count, 0);
  return { weeks, total };
}

function dayLabel(day: Day) {
  return `${day.count} ${day.count === 1 ? "contribution" : "contributions"} on ${dateFormat.format(new Date(day.date))}`;
}

export function GithubActivity() {
  const [calendar, setCalendar] = useState<ReturnType<typeof makeCalendar>>();
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState("");
  const [hovered, setHovered] = useState("");
  const labels = useMemo(
    () =>
      new Map(
        calendar?.weeks.flatMap(({ days }) =>
          days.flatMap((day) =>
            day ? [[day.date, dayLabel(day)] as const] : [],
          ),
        ),
      ),
    [calendar],
  );

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      setFailed(true);
      controller.abort();
    }, 8000);
    fetch(feed, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("GitHub calendar unavailable");
        return response.json();
      })
      .then((payload) => {
        if (!controller.signal.aborted) setCalendar(makeCalendar(payload));
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      })
      .finally(() => window.clearTimeout(timer));
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  function moveDay(event: KeyboardEvent<HTMLButtonElement>) {
    const steps: Record<string, number> = {
      ArrowUp: -1,
      ArrowDown: 1,
      ArrowLeft: -7,
      ArrowRight: 7,
    };
    const step = steps[event.key];
    if (step === undefined && event.key !== "Home" && event.key !== "End")
      return;
    const grid = event.currentTarget.closest("[data-calendar]");
    if (!grid) return;
    const buttons = [
      ...grid.querySelectorAll<HTMLButtonElement>("button[data-date]"),
    ].filter((cell) => cell.getClientRects().length);
    const visible = buttons.flatMap((cell) =>
      cell.dataset.date ? [cell.dataset.date] : [],
    );
    const last = visible.at(-1);
    if (!last) return;
    event.preventDefault();
    const current = event.currentTarget.dataset.date ?? last;
    const next =
      event.key === "Home"
        ? visible[0]
        : event.key === "End"
          ? last
          : new Date(Date.parse(current) + step * DAY)
              .toISOString()
              .slice(0, 10);
    buttons.find((button) => button.dataset.date === next)?.focus();
  }

  const lastDate = [...labels.keys()].at(-1);

  return (
    <section aria-labelledby="github-activity-heading">
      <h2 id="github-activity-heading" className="nd-heading-l text-foreground">
        GitHub <span className="font-light">activity</span>.
      </h2>
      <div data-scroll-reveal="card" className={`liquid-panel ${styles.card} ${reveal.card}`}>
        <header className={styles.header}>
          <div>
            <p className={styles.summary}>
              {calendar ? (
                <>
                  <strong>{numberFormat.format(calendar.total)}</strong>{" "}
                  contributions in the last year
                </>
              ) : (
                "Contribution calendar"
              )}
            </p>
          </div>
          <a
            className={`liquid-control ${styles.link}`}
            href={PROFILE}
            target="_blank"
            rel="noreferrer"
            aria-label={`View @${HANDLE}’s full year on GitHub`}
          >
            @{HANDLE} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </header>

        {calendar ? (
          <div className={styles.body}>
            <p id="github-calendar-help" className="sr-only">
              Use the arrow keys to explore contribution dates.
            </p>
            <div className={styles.chart}>
              <div className={styles.weekdays} aria-hidden="true">
                <span></span>
                <span>Mon</span>
                <span></span>
                <span>Wed</span>
                <span></span>
                <span>Fri</span>
                <span></span>
              </div>
              <div className={styles.weeks} data-calendar="">
                {calendar.weeks.map((week, index) => {
                  const remaining = calendar.weeks.length - index;
                  return (
                    <div
                      key={week.key}
                      className={styles.week}
                      data-desktop-only={remaining > 26 ? "" : undefined}
                      data-tablet-only={remaining > 16 ? "" : undefined}
                    >
                      <div
                        className={styles.month}
                        aria-hidden="true"
                        data-start={week.newMonth ? "" : undefined}
                      >
                        {week.label}
                      </div>
                      {week.days.map((day, weekday) =>
                        day ? (
                          <button
                            key={day.date}
                            type="button"
                            className={styles.day}
                            data-date={day.date}
                            data-level={day.level}
                            tabIndex={day.date === lastDate ? 0 : -1}
                            aria-label={labels.get(day.date)}
                            aria-describedby={
                              day.date === lastDate
                                ? "github-calendar-help"
                                : undefined
                            }
                            data-selected={day.date === active ? "" : undefined}
                            onKeyDown={moveDay}
                            onFocus={() => setActive(day.date)}
                            onBlur={() => setActive("")}
                            onClick={() => setActive(day.date)}
                            onMouseEnter={() => setHovered(day.date)}
                            onMouseLeave={() => setHovered("")}
                          />
                        ) : (
                          <div
                            key={new Date(
                              Date.parse(week.key) + weekday * DAY,
                            ).toISOString()}
                            aria-hidden="true"
                            className={styles.day}
                          />
                        ),
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            <footer className={styles.footer}>
              <span id="github-calendar-detail" className={styles.detail}>
                {labels.get(hovered) || labels.get(active) || (
                  <>
                    <span className={styles.year}>Past 12 months</span>
                    <span className={styles.recent}>
                      Recent weeks · <a href={PROFILE}>View full year</a>
                    </span>
                  </>
                )}
              </span>
              <div className={styles.legend} aria-hidden="true">
                Less{" "}
                <span className={styles.swatches}>
                  {levels.map((level) => (
                    <span
                      key={level}
                      className={styles.day}
                      data-level={level}
                    />
                  ))}
                </span>{" "}
                More
              </div>
            </footer>
          </div>
        ) : (
          <div className={styles.placeholder} role="status">
            {failed ? (
              <>
                Activity couldn’t load.{" "}
                <a href={PROFILE}>
                  View the calendar on GitHub{" "}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </>
            ) : (
              <>
                <span>Loading contributions…</span>
                <div aria-hidden="true" className={styles.calendarSkeleton} />
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
