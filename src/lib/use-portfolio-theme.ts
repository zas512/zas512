import { useSyncExternalStore } from "react";
import { defaultTheme, resolveTheme, themeChangeEvent } from "./themes";

function subscribe(onChange: () => void) {
  window.addEventListener(themeChangeEvent, onChange);
  return () => window.removeEventListener(themeChangeEvent, onChange);
}

export function usePortfolioTheme() {
  return useSyncExternalStore(
    subscribe,
    () => resolveTheme(document.documentElement.dataset.theme),
    () => defaultTheme,
  );
}
