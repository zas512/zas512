"use client";

import { Globe } from "@/components/ui/globe";
import type { PortfolioTheme } from "@/lib/themes";
import { usePortfolioTheme } from "@/lib/use-portfolio-theme";
import type { COBEOptions } from "cobe";
import { useEffect, useRef, useState } from "react";

const REGIONS = [
  { code: "GB", label: "UK" },
  { code: "PK", label: "Pakistan" },
  { code: "US", label: "USA" },
];

const globeConfig: COBEOptions = {
  width: 420,
  height: 420,
  devicePixelRatio: 1,
  phi: 0,
  theta: 0.28,
  dark: 1,
  diffuse: 0.55,
  mapSamples: 8500,
  mapBrightness: 2.6,
  baseColor: [0.57, 0.37, 0.86],
  markerColor: [0.08, 0.95, 0.58],
  glowColor: [0.27, 0.12, 0.42],
  markers: [{ location: [33.7, 73.1], size: 0.065 }],
};

// COBE shades the canvas in WebGL, separately from the CSS-colored SVG fallback.
const globeThemes = {
  dark: globeConfig,
  arcade: {
    ...globeConfig,
    mapBrightness: 1.85,
    baseColor: [0.21, 0.68, 0.79],
    markerColor: [1, 0.75, 0.32],
    glowColor: [0.08, 0.28, 0.43],
  },
  light: {
    ...globeConfig,
    dark: 0,
    mapBrightness: 1.6,
    baseColor: [0.45, 0.63, 0.53],
    markerColor: [0.16, 0.43, 0.33],
    glowColor: [0.83, 0.91, 0.84],
  },
  sakura: {
    ...globeConfig,
    dark: 0,
    mapBrightness: 1.55,
    baseColor: [0.55, 0.63, 0.55],
    markerColor: [0.49, 0.24, 0.27],
    glowColor: [0.89, 0.9, 0.83],
  },
  terminal: {
    ...globeConfig,
    baseColor: [0.41, 0.69, 0.43],
    markerColor: [0.72, 0.98, 0.56],
    glowColor: [0.12, 0.27, 0.15],
  },
} satisfies Record<PortfolioTheme["id"], COBEOptions>;

export default function LocationCard() {
  const { id } = usePortfolioTheme();
  const root = useRef<HTMLDivElement>(null);
  const [showGlobe, setShowGlobe] = useState(false);

  useEffect(() => {
    const node = root.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const query = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let inView = false;
    const sync = () => setShowGlobe(inView && query.matches && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = Boolean(entry?.isIntersecting);
      sync();
    });
    observer.observe(node);
    query.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      query.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="relative z-10 px-5 pt-5 sm:px-6 sm:pt-6">
        <p className="font-display text-xl font-medium tracking-tight text-foreground sm:text-2xl text-center">Time zones I can work with</p>
        <section className="mt-2 flex gap-3 items-center justify-center">
          {REGIONS.map((region) => (
            <span
              key={region.code}
              className={`liquid-chip rounded-full border px-2.5 py-1 text-xs font-medium ${region.code === "PK" ? "border-accent/35 bg-accent-soft text-accent" : "border-border bg-surface-elevated text-foreground-muted"}`}
            >
              {region.label}
            </span>
          ))}
        </section>
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 top-20 bottom-12 lg:bottom-3">
        <svg viewBox="0 0 200 200" className="absolute top-1/2 left-1/2 aspect-square w-[78%] max-w-56 -translate-x-1/2 -translate-y-1/2 opacity-80 lg:max-w-80" fill="none">
          <circle cx="100" cy="100" r="93" fill="var(--globe-water, #171124)" stroke="var(--globe-outline, #65517f)" />
          <g stroke="var(--globe-outline, #8570ab)" strokeOpacity=".27">
            <ellipse cx="100" cy="100" rx="62" ry="93" />
            <ellipse cx="100" cy="100" rx="29" ry="93" />
            <ellipse cx="100" cy="100" rx="93" ry="44" />
            <path d="M7 100h186" />
          </g>
          <g fill="var(--globe-land, #9475cd)" fillOpacity=".55" stroke="var(--globe-outline, #bda0fc)" strokeOpacity=".65">
            <path d="m29 66 10-15 12-5 11 4 8-7 12 3-5 13-10 6-4 12-7 5 5 11-9-1-8-12-10-3z" />
            <path d="m62 98 13 3 9 8 15 1 8 8-7 19-10 9-5 13-9 10-4-6 2-16-6-10-3-20-6-8z" />
            <path d="m96 62 5-6 9 2 4 7-5 7-12-2-5 5-5-3z" />
            <path d="m100 84 15-5 19 10 2 10 10 3-7 9-7 20-12 14-10-6-4-19-15-11 1-13z" />
            <path d="m111 61 10-10 14 4 13-11 16 2 12 12 9 16-13-4-6 10-12 4-4 15-8-5-4-12-18-7-10-9z" />
          </g>
          <circle cx="151" cy="83" r="3" fill="var(--accent)" />
        </svg>
        {showGlobe && (
          <Globe
            className="top-1/2 left-1/2 w-[78%] max-w-64 lg:w-full lg:max-w-105 -translate-x-1/2 -translate-y-1/2"
            config={globeThemes[id]}
          />
        )}
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-surface via-surface/85 to-transparent" />
    </div>
  );
}
