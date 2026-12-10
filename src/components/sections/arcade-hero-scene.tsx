"use client";

import { useEffect, useRef } from "react";

const root = "/arcade-local";
const pickups = [
  { id: "h", at: 0.78, color: "#ffc85b" },
  { id: "l", at: 0.53, color: "#80efff" },
  { id: "s", at: 0.28, color: "#ff9b65" },
] as const;
const cycle = 10500;

function loadArt(name: string) {
  const image = new Image();
  image.src = root + "/" + name + ".png";
  return image.decode().then(() => image);
}

export function ArcadeHeroScene() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let alive = true;
    let cleanup: (() => void) | undefined;

    Promise.all([
      loadArt("jungle"),
      loadArt("ground"),
      loadArt("mario"),
      ...pickups.map(({ id }) => loadArt(id)),
    ]).then(([jungle, ground, mario, ...boxes]) => {
      if (!alive) return;
      let visible = true;
      const start = performance.now();

      function draw(ms: number) {
        if (!canvas || !ctx) return;
        const bounds = canvas.getBoundingClientRect();
        const scale = Math.max(2, Math.round(bounds.height / 112));
        const w = Math.max(1, Math.ceil(bounds.width / scale));
        const h = Math.max(1, Math.ceil(bounds.height / scale));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        const still = reduced.matches;
        const elapsed = still ? 0 : (ms - start) % cycle;
        const progress = Math.min(1, elapsed / 9700);
        const floor = h - 16;
        const x = Math.round(still ? w * 0.87 : w + 13 - (w + 28) * progress);
        ctx.imageSmoothingEnabled = false;
        ctx.fillStyle = "#0b1425";
        ctx.fillRect(0, 0, w, h);

        const sy = Math.min(jungle.height - 1, 10);
        const sh = Math.min(130, jungle.height - sy);
        const sw = Math.min(jungle.width, Math.ceil((w * sh) / h));
        const sx = Math.floor(Math.max(0, jungle.width - sw) * (0.49 + 0.16 * (1 - progress)));
        ctx.globalAlpha = 0.77;
        ctx.drawImage(jungle, sx, sy, sw, sh, 0, -2, w, h + 2);
        ctx.globalAlpha = 1;
        const dusk = ctx.createLinearGradient(0, 0, 0, h);
        dusk.addColorStop(0, "#0b1425");
        dusk.addColorStop(0.43, "#0b142550");
        dusk.addColorStop(1, "#0b142510");
        ctx.fillStyle = dusk;
        ctx.fillRect(0, 0, w, h);

        for (let left = 0; left < w; left += 16) {
          ctx.drawImage(ground, left, floor, 16, 16);
        }

        let equipped = -1;
        let boxX = 0;
        for (const [i, pickup] of pickups.entries()) {
          const px = Math.round(w * pickup.at);
          if (!still && x <= px) {
            equipped = i;
            boxX = px;
          } else {
            const bob = still ? 0 : Math.round(Math.sin(elapsed / 240 + i) * 2);
            const box = boxes[i];
            ctx.drawImage(box, px - 7, floor - 15 + bob, 14, 14);
          }
        }
        const pose = still ? 0 : Math.floor(elapsed / 105) % 3;
        ctx.save();
        ctx.translate(x, floor);
        ctx.scale(-1, 1);
        ctx.drawImage(mario, pose * 16, 0, 16, 32, -8, -27, 14, 27);
        ctx.restore();

        if (equipped < 0) return;
        const gun = pickups[equipped];
        const y = floor - 15;
        const pulse = elapsed % (equipped === 0 ? 220 : equipped === 1 ? 570 : 700);
        ctx.fillStyle = "#17232b";
        ctx.fillRect(x - 14, y + 1, 13, 4);
        ctx.fillStyle = gun.color;
        ctx.fillRect(x - 13, y + 1, equipped === 1 ? 11 : 7, 2);

        if (boxX - x < Math.max(12, w * 0.055)) {
          ctx.globalAlpha = 0.88;
          ctx.font = "6px monospace";
          ctx.fillText(["HEAVY MG", "LASER", "SHOTGUN"][equipped], x - 13, y - 21);
          ctx.globalAlpha = 1;
        }

        if (equipped === 1) {
          if (pulse < 155) {
            ctx.fillStyle = "#65dfff";
            ctx.fillRect(x - 70, y, 56, 3);
            ctx.fillStyle = "#e4fdff";
            ctx.fillRect(x - 70, y + 1, 56, 1);
          }
        } else {
          const rounds = equipped === 0 ? 2 : 5;
          for (let i = 0; i < rounds; i++) {
            const distance = pulse * 0.16 + i * 5;
            if (distance > 45) continue;
            ctx.fillRect(Math.round(x - 16 - distance), Math.round(y + (equipped === 2 ? (i - 2) * distance / 13 : i * 2)), 3, 1);
          }
        }
      }

      function tick(ms: number) {
        if (visible && !document.hidden) draw(ms);
        if (!reduced.matches && visible && !document.hidden)
          frame = requestAnimationFrame(tick);
      }
      function refresh() {
        cancelAnimationFrame(frame);
        if (visible && !document.hidden) tick(performance.now());
      }
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        refresh();
      });
      const resize = new ResizeObserver(refresh);
      observer.observe(canvas);
      resize.observe(canvas);
      document.addEventListener("visibilitychange", refresh);
      reduced.addEventListener("change", refresh);
      refresh();
      cleanup = () => {
        observer.disconnect();
        resize.disconnect();
        document.removeEventListener("visibilitychange", refresh);
        reduced.removeEventListener("change", refresh);
      };
    }).catch(() => {
      // The private preview assets are intentionally not distributed in the repo.
    });

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      cleanup?.();
    };
  }, []);

  return <canvas aria-hidden="true" className="arcade-hero-canvas" ref={ref} />;
}

