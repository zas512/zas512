const ribbon = {
  kind: "ribbon",
  src: "/scenes/hero-bg.json",
  poster: "/scenes/hero-bg.webp",
} as const;

const arcade = {
  id: "arcade",
  label: "Arcade",
  scheme: "dark",
  hero: { kind: "arcade" },
  atmosphere: "none",
} as const;

export const portfolioThemes = [
  {
    id: "dark",
    label: "Dark",
    scheme: "dark",
    hero: ribbon,
    atmosphere: "glows",
  },
  {
    id: "light",
    label: "Light",
    scheme: "light",
    hero: ribbon,
    atmosphere: "glows",
  },
  {
    id: "sakura",
    label: "Riverbank",
    scheme: "light",
    hero: { kind: "water", src: "/scenes/sakura-water.json" },
    atmosphere: "sakura",
  },
  {
    id: "terminal",
    label: "Terminal",
    scheme: "dark",
    hero: { kind: "trace" },
    atmosphere: "none",
  },
  ...(process.env.NODE_ENV === "development" ? [arcade] : []),
] as const;

export type PortfolioTheme = (typeof portfolioThemes)[number];
export const defaultTheme = portfolioThemes[0];
export const themeChangeEvent = "portfolio-theme-change";
const storageKey = "portfolio-theme";

export function resolveTheme(id?: string) {
  return portfolioThemes.find((theme) => theme.id === id) ?? defaultTheme;
}

export function saveTheme(root: HTMLElement, theme: PortfolioTheme) {
  root.dataset.colorScheme = theme.scheme;
  root.dataset.theme = theme.id;
  try {
    localStorage.setItem(storageKey, theme.id);
  } catch {
    // The selected theme still applies when storage is unavailable.
  }
  window.dispatchEvent(new Event(themeChangeEvent));
}

// Only the identifiers and browser color scheme are needed before hydration.
const initialThemes = portfolioThemes.map(({ id, scheme }) => ({ id, scheme }));
export const themeInitScript = `try {
  const saved = localStorage.getItem(${JSON.stringify(storageKey)});
  const theme = ${JSON.stringify(initialThemes)}.find((theme) => theme.id === saved);
  if (theme) {
    const root = document.documentElement;
    root.dataset.colorScheme = theme.scheme;
    root.dataset.theme = theme.id;
  }
} catch {}`;
