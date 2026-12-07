"use client";

import { techStack } from "@/lib/data";
import { Cloud, Layers3 } from "lucide-react";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import {
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGithubactions,
  SiJavascript,
  SiKubernetes,
  SiLangchain,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiRedux,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiWebrtc,
} from "react-icons/si";
import styles from "./tech-orbit.module.css";

const marks = {
  typescript: SiTypescript,
  javascript: SiJavascript,
  python: SiPython,
  react: SiReact,
  nextdotjs: SiNextdotjs,
  redux: SiRedux,
  tailwindcss: SiTailwindcss,
  nodedotjs: SiNodedotjs,
  express: SiExpress,
  fastapi: SiFastapi,
  langchain: SiLangchain,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  redis: SiRedis,
  supabase: SiSupabase,
  amazonwebservices: Cloud,
  docker: SiDocker,
  kubernetes: SiKubernetes,
  githubactions: SiGithubactions,
  webrtc: SiWebrtc,
};

const appTools = techStack.filter((tool) =>
  ["Language", "Frontend"].includes(tool.category),
);
const systemTools = techStack.filter(
  (tool) => !["Language", "Frontend"].includes(tool.category),
);

export function TechOrbit() {
  const field = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = field.current;
    if (!element || !("IntersectionObserver" in window)) return;
    let visible = false;
    const sync = () => setPlaying(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      sync();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <section
      id="toolkit"
      aria-labelledby="toolkit-heading"
      className="scroll-mt-24"
    >
      <div>
        <div className="grid min-w-0 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)] xl:gap-14">
          <header className="max-w-xl">
            <h2 id="toolkit-heading" className="nd-heading-l text-foreground">
              The toolkit <span className="font-light">in orbit</span>.
            </h2>
            <p className="mt-4 max-w-[38ch] text-base leading-relaxed text-foreground-muted">
              The tools I use to build the interface, power the backend, and
              ship the product.
            </p>
          </header>

          <div className={styles.figure}>
            <div
              ref={field}
              className={`liquid-panel ${styles.field}`}
              data-playing={playing}
              aria-hidden="true"
            >
              <div className={`liquid-chip ${styles.core}`}>
                <Layers3 />
                <span>Product</span>
              </div>
              <OrbitLane lane="inner" tools={appTools} />
              <OrbitLane lane="outer" tools={systemTools} />
            </div>
            <ul aria-label="Toolkit" className={styles.toolIndex}>
              {techStack.map((tool) => (
                <li key={tool.slug}>{tool.name}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function OrbitLane({
  lane,
  tools,
}: Readonly<{ lane: "inner" | "outer"; tools: typeof techStack }>) {
  return (
    <div className={styles.lane} data-lane={lane}>
      <div className={styles.rotor}>
        {tools.map((tool, index) => {
          const angle = (2 * Math.PI * index) / tools.length - Math.PI / 2;
          const Mark = marks[tool.slug as keyof typeof marks];
          const ink = ["1C3C3C", "333333"].includes(tool.color)
            ? "var(--foreground-muted)"
            : `#${tool.color}`;
          return (
            <div
              key={tool.slug}
              className={styles.position}
              data-tool={tool.slug}
              style={
                {
                  "--orbit-x": `${50 + Math.cos(angle) * 50}%`,
                  "--orbit-y": `${50 + Math.sin(angle) * 50}%`,
                  "--tool-ink": ink,
                } as CSSProperties
              }
            >
              <div className={`liquid-chip ${styles.chip}`}>
                {Mark && <Mark />}
                <span>{tool.name}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
