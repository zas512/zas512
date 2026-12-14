"use client";

import { inkRevealFrames } from "@/lib/portfolio-theme";
import { type PortfolioTheme, portfolioThemes, saveTheme } from "@/lib/themes";
import { usePortfolioTheme } from "@/lib/use-portfolio-theme";
import { Check, Gamepad2, Leaf, Moon, Sun, Terminal, X } from "lucide-react";
import { type MouseEvent, useId, useRef } from "react";
import { flushSync } from "react-dom";

const icons = { dark: Moon, light: Sun, sakura: Leaf, terminal: Terminal, arcade: Gamepad2 };

export function ThemeToggle() {
  const current = usePortfolioTheme();
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const picker = useRef<HTMLFieldSetElement>(null);
  const active = useRef<ViewTransition | null>(null);
  const ink = useRef<SVGPathElement>(null);
  const Icon = icons[current.id];

  async function choose(
    event: MouseEvent<HTMLButtonElement>,
    theme: PortfolioTheme,
  ) {
    const root = document.documentElement;
    const button = event.currentTarget.getBoundingClientRect();
    const x = event.detail ? event.clientX : button.left + button.width / 2;
    const y = event.detail ? event.clientY : button.top + button.height / 2;
    picker.current?.hidePopover();
    trigger.current?.focus({ preventScroll: true });
    if (current.id === theme.id) return;

    function applyTheme() {
      flushSync(() => saveTheme(root, theme));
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
        ref={trigger}
        type="button"
        className="theme-toggle liquid-control"
        popoverTarget={id}
        aria-label={`Choose theme (${current.label})`}
      >
        <Icon aria-hidden="true" size={16} />
      </button>
      <fieldset
        id={id}
        ref={picker}
        popover="auto"
        className="theme-options liquid-panel"
      >
        <legend className="sr-only">Theme choices</legend>
        <div className="theme-sheet-header">
          <span>Appearance</span>
          <button type="button" aria-label="Close theme choices" popoverTarget={id} popoverTargetAction="hide">
            <X aria-hidden="true" size={18} />
          </button>
        </div>
        {portfolioThemes.map((theme) => {
          const ThemeIcon = icons[theme.id];
          const selected = current.id === theme.id;
          return (
            <button
              key={theme.id}
              type="button"
              aria-pressed={selected}
              onClick={(event) => void choose(event, theme)}
            >
              <ThemeIcon size={16} aria-hidden="true" />
              {theme.label}
              {selected && <Check size={15} aria-hidden="true" />}
            </button>
          );
        })}
      </fieldset>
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
