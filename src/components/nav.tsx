"use client";
import { profile } from "@/lib/data";
import {
  playSound,
  playToolkitShimmer,
  unlockSound
} from "@/lib/interaction-sound";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { AmbientPlayer } from "./ambient-player";
import styles from "./nav.module.css";
import { ThemeToggle } from "./theme-toggle";

export default function Nav() {
  const pathname = usePathname();
  const workActive = pathname === "/work" || pathname.startsWith("/work/");

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (
        event.button ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey
      )
        return;
      const target = event.target instanceof Element ? event.target : null;
      const control = target?.closest(
        "a[href], button, [role='button'], input[type='button'], input[type='submit']"
      );
      if (!control?.closest("#main-content, nav[aria-label='Main navigation']"))
        return;
      if (control.closest(":disabled, [aria-disabled='true'], [inert]")) return;
      const kind = control.getAttribute("data-sound");
      if (kind === "silent") return;
      // Copy has its own confirmation cue, played only after the copy succeeds.
      if (kind === "copy") {
        void unlockSound();
        return;
      }
      const cue =
        kind === "nav" || kind === "back" || kind === "open" ? kind : "tap";
      if (!playSound(cue)) void unlockSound().then(() => playSound(cue));
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (pathname !== "/" || !("IntersectionObserver" in window)) return;
    const toolkit = document.getElementById("toolkit-heading");
    if (!toolkit) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry && entry.intersectionRatio >= 0.7) playToolkitShimmer();
      },
      { threshold: 0.7 }
    );
    observer.observe(toolkit);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header className="animate-nav-in liquid-bar fixed inset-x-0 top-0 z-50 border-b">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 font-sans sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          data-sound="nav"
          className="group flex items-center gap-2 text-foreground"
        >
          <span className="font-sans text-sm font-medium">
            {profile.handle}
          </span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className={`${styles.tabs} relative isolate grid items-center`}
            data-selected={
              workActive ? "work" : pathname === "/" ? "home" : "none"
            }
          >
            <span
              aria-hidden="true"
              className={`${styles.indicator} pointer-events-none absolute inset-y-0 left-0 rounded-full`}
            >
              <span className={styles.glass} />
            </span>
            <NavLink to="/" label="Home" active={pathname === "/"} />
            <NavLink
              to="/work"
              label="Work"
              active={workActive}
              current={pathname === "/work"}
            />
          </div>
          <ThemeToggle />
          <AmbientPlayer />
        </div>
      </nav>
    </header>
  );
}

function NavLink({
  to,
  label,
  active,
  current = active
}: Readonly<{
  to: "/" | "/work";
  label: string;
  active: boolean;
  current?: boolean;
}>) {
  return (
    <Link
      href={to}
      data-sound="nav"
      aria-current={current ? "page" : undefined}
      className={`relative z-10 inline-flex min-h-11 items-center justify-center rounded-full border border-transparent font-sans text-sm font-normal transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none ${
        active
          ? "text-[var(--nav-active-ink,#fffbff)]"
          : "text-foreground-muted hover:text-foreground"
      }`}
    >
      {label}
    </Link>
  );
}
