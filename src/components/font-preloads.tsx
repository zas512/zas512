"use client";

import { preload } from "react-dom";

const criticalFonts = [
  "/fonts/ABCDiatype-Medium.c86deac8.woff2",
  "/fonts/ABCDiatype-Light.1a9eca98.woff2",
  "/fonts/ABCDiatypeSemi-Mono-Regular.39db908c.woff2",
] as const;

export function FontPreloads() {
  // React emits these hints during SSR and deduplicates them on hydration.
  for (const href of criticalFonts) {
    preload(href, {
      as: "font",
      type: "font/woff2",
      crossOrigin: "anonymous",
    });
  }
  return null;
}
