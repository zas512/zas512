"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

type SakuraInstance = { stop: (graceful?: boolean) => void };

declare global {
  interface Window {
    Sakura?: new (
      selector: string,
      options: {
        delay: number;
        fallSpeed: number;
        minSize: number;
        maxSize: number;
        colors: {
          gradientColorStart: string;
          gradientColorEnd: string;
          gradientColorDegree: number;
        }[];
      },
    ) => SakuraInstance;
  }
}

export function SakuraAtmosphere() {
  const backdrop = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = backdrop.current;
    const Sakura = window.Sakura;
    if (!host || !Sakura || !ready) return;

    const reduce = matchMedia(
      "(prefers-reduced-motion: reduce), (forced-colors: active)",
    );
    let instance: SakuraInstance | undefined;
    let layer: HTMLDivElement | undefined;

    function stop() {
      instance?.stop(true);
      // The library can have a final callback queued. Detach its target before restarting.
      layer?.remove();
      instance = undefined;
      layer = undefined;
    }

    function sync() {
      if (reduce.matches || document.hidden) {
        stop();
      } else if (!instance && host && Sakura) {
        layer = document.createElement("div");
        layer.id = "sakura-petal-layer";
        host.append(layer);
        instance = new Sakura(`#${layer.id}`, {
          delay: 430,
          fallSpeed: 1.65,
          minSize: 8,
          maxSize: 19,
          colors: [
            {
              gradientColorStart: "#b6787e",
              gradientColorEnd: "#dfb8b5",
              gradientColorDegree: 135,
            },
            {
              gradientColorStart: "#cc9c9b",
              gradientColorEnd: "#ead1c8",
              gradientColorDegree: 120,
            },
            {
              gradientColorStart: "#9e606a",
              gradientColorEnd: "#d6a6a7",
              gradientColorDegree: 150,
            },
          ],
        });
      }
    }

    sync();
    reduce.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      reduce.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      stop();
    };
  }, [ready]);

  return (
    <>
      <link rel="stylesheet" href="/vendor/sakura.min.css" />
      <Script src="/vendor/sakura.min.js" onReady={() => setReady(true)} />
      <div ref={backdrop} aria-hidden="true" className="sakura-atmosphere" />
    </>
  );
}
