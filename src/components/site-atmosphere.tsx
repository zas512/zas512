"use client";

import { useEffect, useRef } from "react";
import styles from "./site-atmosphere.module.css";

const contours = [-102, -68, -34, 0, 34, 68, 102];
const bend =
  "M -180 800 C125 694 286 764 462 569 C638 374 540 259 735 187 C910 123 1050 205 1370 -35";

function Lines() {
  return (
    <>
      <path
        d={bend}
        className={styles.trace}
        vectorEffect="non-scaling-stroke"
      />
      {contours.map((offset) => (
        <path
          key={offset}
          d={bend}
          transform={`translate(0 ${offset})`}
          className={styles.line}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </>
  );
}

export function SiteAtmosphere() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    if (!layer) return;
    const sync = () => layer.toggleAttribute("data-moving", !document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  return (
    <div
      ref={ref}
      className={styles.atmosphere}
      data-site-atmosphere=""
      aria-hidden="true"
    >
      <svg
        className={styles.contours}
        aria-hidden="true"
        viewBox="0 0 1200 740"
        preserveAspectRatio="none"
      >
        <g fill="none" strokeLinecap="round">
          <Lines />
          <g className={styles.echo} transform="translate(-365 -270)">
            <Lines />
          </g>
        </g>
      </svg>
    </div>
  );
}
