import { useSyncExternalStore } from "react";
import { defaultTheme, resolveTheme } from "./themes";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

export function usePortfolioTheme() {
  return useSyncExternalStore(
    subscribe,
    () => resolveTheme(document.documentElement.dataset.theme),
    () => defaultTheme,
  );
}
