"use client";
import { profile } from "@/lib/data";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./nav.module.css";

export default function Nav() {
  const pathname = usePathname();
  const workActive = pathname === "/work" || pathname.startsWith("/work/");

  return (
    <header className="animate-nav-in liquid-bar fixed inset-x-0 top-0 z-50 border-b">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 font-sans sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          className="group flex items-center gap-2 text-foreground"
        >
          <span className="font-sans text-sm font-medium">
            {profile.handle}
          </span>
        </Link>
        <div
          className={`${styles.tabs} relative isolate grid items-center`}
          data-selected={workActive ? "work" : pathname === "/" ? "home" : "none"}
        >
          <span
            aria-hidden="true"
            className={`${styles.indicator} pointer-events-none absolute inset-y-0 left-0 rounded-full`}
          >
            <span className={styles.glass} />
          </span>
          <NavLink to="/" label="Home" active={pathname === "/"} />
          <NavLink to="/work" label="Work" active={workActive} />
        </div>
      </nav>
    </header>
  );
}

function NavLink({
  to,
  label,
  active
}: Readonly<{
  to: "/" | "/work";
  label: string;
  active: boolean;
}>) {
  return (
    <Link
      href={to}
      aria-current={active ? "page" : undefined}
      className={`relative z-10 inline-flex min-h-11 items-center justify-center rounded-full border border-transparent font-sans text-sm font-normal transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none ${
        active
          ? "text-[#fffbff]"
          : "text-foreground-muted hover:text-foreground"
      }`}
    >
      {label}
    </Link>
  );
}
