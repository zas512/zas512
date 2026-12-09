"use client";

import Unicorn from "@/components/Unicorn";
import { usePortfolioTheme } from "@/lib/use-portfolio-theme";

export function ThemedHeroScene() {
  const { hero } = usePortfolioTheme();
  return <Unicorn src={hero.src} poster={hero.poster} />;
}
