"use client";
import { useEffect, useRef } from "react";
import { preload } from "react-dom";

type UnicornScene = { destroy: () => void };
type UnicornStudioApi = {
  addScene: (opts: {
    element: HTMLElement;
    filePath: string;
    production?: boolean;
    lazyLoad?: boolean;
    scale?: number;
    dpi?: number;
    fps?: number;
  }) => Promise<UnicornScene>;
};

declare global {
  interface Window {
    UnicornStudio?: UnicornStudioApi;
  }
}

const SCRIPT_SRC = "/vendor/unicornStudio.umd.js";
const MOTION_QUERY = "(prefers-reduced-motion: no-preference)";
let loader: Promise<UnicornStudioApi> | null = null;

export function loadUnicorn(): Promise<UnicornStudioApi> {
  if (window.UnicornStudio) return Promise.resolve(window.UnicornStudio);
  loader ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    script.onload = () =>
      window.UnicornStudio
        ? resolve(window.UnicornStudio)
        : reject(new Error("UnicornStudio missing"));
    script.onerror = () => {
      loader = null;
      reject(new Error(`Failed to load ${SCRIPT_SRC}`));
    };
    document.head.appendChild(script);
  });
  return loader;
}

export default function Unicorn({
  src,
  poster,
}: Readonly<{ src: string; poster?: string }>) {
  const ref = useRef<HTMLDivElement>(null);

  // Discover the poster and scene assets in the initial HTML, not after hydration.
  if (poster) preload(poster, { as: "image", type: "image/webp" });
  preload(SCRIPT_SRC, { as: "script", media: MOTION_QUERY });
  preload(src, { as: "fetch", crossOrigin: "anonymous", media: MOTION_QUERY });

  useEffect(() => {
    const element = ref.current;
    if (!element || !window.matchMedia(MOTION_QUERY).matches) return;
    let scene: UnicornScene | null = null;
    let cancelled = false;
    loadUnicorn()
      .then((us) => {
        if (cancelled) return;
        return us.addScene({
          element,
          filePath: src,
          production: true,
          lazyLoad: false,
        });
      })
      .then((s) => {
        if (!s) return;
        if (cancelled) s.destroy();
        else scene = s;
      })
      .catch(() => {
          /* If WebGL or the runtime fails, keep the static backdrop. */
      });
    return () => {
      cancelled = true;
      scene?.destroy();
    };
  }, [src]);

  return (
    <div
      ref={ref}
      className="absolute inset-0 z-0 size-full bg-cover bg-center"
      style={poster ? { backgroundImage: `url("${poster}")` } : undefined}
    />
  );
}
