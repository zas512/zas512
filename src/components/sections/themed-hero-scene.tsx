"use client";

import Unicorn from "@/components/Unicorn";
import { usePortfolioTheme } from "@/lib/use-portfolio-theme";
import { TerminalHeroTrace } from "./terminal-hero-trace";

export function ThemedHeroScene() {
  const { hero } = usePortfolioTheme();
  return (
    <div className="absolute inset-0" data-hero-scene={hero.kind}>
      {hero.kind === "trace" ? (
        <TerminalHeroTrace />
      ) : (
        <Unicorn
          src={hero.src}
          poster={hero.kind === "ribbon" ? hero.poster : undefined}
        />
      )}
    </div>
  );
}
