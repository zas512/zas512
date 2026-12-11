"use client";

import { useEffect, useRef } from "react";
import { type ArcadeSprites, drawArcadeScene } from "./arcade-hero-art";

async function loadSprite(name: string) {
  const sprite = new Image();
  sprite.src = `/arcade-local/${name}.png`;
  try {
    await sprite.decode();
    return sprite;
  } catch {
    return undefined;
  }
}

export function ArcadeHeroScene() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !ctx) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = true;
    let elapsed = 0;
    let previous: number | undefined;
    let width = 1;
    let height = 1;
    let sprites: ArcadeSprites | undefined;
    let disposed = false;

    const tick = (now: number) => {
      if (!visible || document.hidden) return;
      if (previous !== undefined) elapsed += Math.max(0, now - previous);
      previous = now;
      drawArcadeScene(
        ctx,
        width,
        height,
        reduced.matches ? 0 : elapsed,
        reduced.matches,
        sprites,
      );
      if (!reduced.matches) frame = requestAnimationFrame(tick);
    };

    function refresh() {
      cancelAnimationFrame(frame);
      previous = undefined;
      tick(performance.now());
    }

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const pixel = Math.max(2, Math.round(bounds.width / 240));
      width = Math.max(1, Math.round(bounds.width / pixel));
      height = Math.max(1, Math.round(bounds.height / pixel));
      canvas.width = width;
      canvas.height = height;
      refresh();
    };

    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    const size = new ResizeObserver(resize);
    viewport.observe(canvas);
    size.observe(canvas);
    reduced.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", refresh);
    resize();
    if (process.env.NODE_ENV === "development") {
      void Promise.all(["mario", "h", "l", "s"].map(loadSprite)).then(
        ([runner, ...pickups]) => {
          if (disposed) return;
          sprites = { runner, pickups };
          refresh();
        },
      );
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      viewport.disconnect();
      size.disconnect();
      reduced.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  return <canvas className="arcade-hero-canvas" ref={ref} />;
}
