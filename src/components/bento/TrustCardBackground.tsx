"use client";

import { person } from "@/app/resources";
import { loadUnicorn } from "@/components/Unicorn";
import Image from "next/image";
import { useEffect, useRef } from "react";

const SPEED_SCENE = "/src/img/index/performance-bg.json";
const SPEED_POSTER = "/src/img/index/performance-bg.webp";

export function TrustCardBackground() {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = sceneRef.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let intersecting = false;
    let disposed = false;
    let version = 0;
    let pending = false;
    let scene: { destroy: () => void } | undefined;

    function stop() {
      version += 1;
      element?.removeAttribute("data-running");
      scene?.destroy();
      scene = undefined;
    }

    function start() {
      if (
        !element ||
        disposed ||
        scene ||
        pending ||
        !intersecting ||
        document.hidden ||
        !motion.matches
      ) {
        return;
      }

      pending = true;
      const attempt = version;
      void loadUnicorn()
        .then((studio) => {
          if (disposed || attempt !== version) return;
          return studio.addScene({
            element,
            filePath: SPEED_SCENE,
            production: true,
            lazyLoad: false,
            fps: 24,
            dpi: 1,
            scale: 0.75,
          });
        })
        .then((next) => {
          if (!next) return;
          if (disposed || attempt !== version) {
            next.destroy();
            return;
          }
          scene = next;
          element.setAttribute("data-running", "");
        })
        .catch(() => {
          // Keep the poster if the runtime or WebGL is unavailable.
        })
        .finally(() => {
          pending = false;
          if (!disposed && attempt !== version) start();
        });
    }

    function sync() {
      if (document.hidden || !motion.matches || !intersecting) stop();
      else start();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        intersecting = entry.isIntersecting && entry.intersectionRatio >= 0.18;
        sync();
      },
      { threshold: 0.18 },
    );

    observer.observe(element);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);

    return () => {
      disposed = true;
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-full overflow-hidden"
    >
      <div className="absolute inset-0 opacity-55">
        <Image
          src={SPEED_POSTER}
          alt=""
          fill
          sizes="(min-width: 1024px) 65vw, 100vw"
          unoptimized
          className="object-cover object-center"
        />
        <div
          ref={sceneRef}
          className="absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-300 data-[running]:opacity-100"
        />
      </div>
      <div className="absolute inset-0 bg-linear-to-t from-surface via-surface/75 to-transparent lg:bg-linear-to-r lg:from-surface lg:via-surface/70 lg:to-transparent" />
      <Image
        src={person.avatar}
        alt=""
        width={320}
        height={320}
        sizes="(min-width: 1280px) 152px, (min-width: 1024px) 144px, (min-width: 640px) 112px, 96px"
        className="absolute top-6 right-6 size-24 rounded-2xl border border-border-strong object-cover shadow-[0_16px_32px_-18px_#000] sm:right-8 sm:size-28 lg:top-1/2 lg:right-10 lg:size-36 lg:-translate-y-1/2 xl:size-38"
      />
    </div>
  );
}
