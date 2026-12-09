"use client";

import { inkRevealFrames } from "@/lib/portfolio-theme";
import { resolveTheme, saveTheme } from "@/lib/themes";
import { Moon, Sun } from "lucide-react";
import { type MouseEvent, useRef } from "react";

export function ThemeToggle() {
  const active = useRef<ViewTransition | null>(null);
  const ink = useRef<SVGPathElement>(null);

  async function toggle(event: MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const button = event.currentTarget.getBoundingClientRect();
    const x = event.detail ? event.clientX : button.left + button.width / 2;
    const y = event.detail ? event.clientY : button.top + button.height / 2;

    function applyTheme() {
      const next = resolveTheme(
        root.dataset.theme === "light" ? "dark" : "light",
      );
      saveTheme(root, next);
    }

    if (active.current) {
      active.current.skipTransition();
      await active.current.updateCallbackDone;
      applyTheme();
      return;
    }

    const mask = ink.current;
    if (
      !document.startViewTransition ||
      !mask ||
      !CSS.supports("d", 'path("M0 0Z")') ||
      matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)")
        .matches
    ) {
      applyTheme();
      return;
    }

    root.classList.add("theme-revealing");
    const transition = document.startViewTransition(applyTheme);
    active.current = transition;
    let reveal: Animation | undefined;

    try {
      await transition.ready;
      const duration = 1200;
      reveal = mask.animate(
        inkRevealFrames(x, y, root.clientWidth, root.clientHeight),
        {
          duration,
          fill: "forwards",
        },
      );
      // A pseudo-element animation keeps the browser's snapshots alive during the reveal.
      const hold = root.animate([{ opacity: 1 }, { opacity: 1 }], {
        duration,
        pseudoElement: "::view-transition-new(root)",
      });
      await hold.finished;
    } catch {
      transition.skipTransition();
    } finally {
      await transition.finished.catch(() => {});
      reveal?.cancel();
      active.current = null;
      root.classList.remove("theme-revealing");
    }
  }

  return (
    <>
      <button
        type="button"
        className="theme-toggle liquid-control"
        onClick={toggle}
      >
        <Sun aria-hidden="true" data-theme-icon="light" size={16} />
        <Moon aria-hidden="true" data-theme-icon="dark" size={16} />
        <span className="sr-only" data-theme-icon="light">
          Switch to light theme
        </span>
        <span className="sr-only" data-theme-icon="dark">
          Switch to dark theme
        </span>
      </button>
      <svg aria-hidden="true" className="pointer-events-none absolute size-0">
        <defs>
          <filter id="portfolio-ink-edge" colorInterpolationFilters="sRGB">
            <feTurbulence
              baseFrequency=".025 .033"
              numOctaves="2"
              seed="17"
              result="currents"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="currents"
              scale="26"
              xChannelSelector="R"
              yChannelSelector="G"
              result="pools"
            />
            <feTurbulence
              baseFrequency=".21"
              numOctaves="2"
              seed="5"
              result="grain"
            />
            <feDisplacementMap
              in="pools"
              in2="grain"
              scale="7"
              xChannelSelector="R"
              yChannelSelector="G"
              result="edge"
            />
            <feGaussianBlur in="edge" stdDeviation="4" />
            <feComponentTransfer result="wick">
              <feFuncA type="linear" slope=".72" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode in="wick" />
              <feMergeNode in="edge" />
            </feMerge>
          </filter>
          <mask id="portfolio-ink-mask" style={{ maskType: "alpha" }}>
            <path ref={ink} fill="white" filter="url(#portfolio-ink-edge)" />
          </mask>
        </defs>
      </svg>
    </>
  );
}
