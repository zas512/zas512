"use client";
import { profile } from "@/lib/data";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();
  const workActive = pathname === "/work" || pathname.startsWith("/work/");

  return (
    <header className="animate-nav-in fixed inset-x-0 top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl backdrop-saturate-150">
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
        <div className="flex items-center gap-2">
          <NavLink to="/" label="Home" active={pathname === "/"} />
          <NavLink to="/work" label="Work" active={workActive} />
          <NavLink
            to="/resume"
            label="Résumé"
            active={pathname === "/resume"}
          />
        </div>
      </nav>
    </header>
  );
}

function NavLink({
  to,
  label,
  active,
}: Readonly<{
  to: "/" | "/work" | "/resume";
  label: string;
  active: boolean;
}>) {
  return (
    <Link
      href={to}
      aria-current={active ? "page" : undefined}
      className={`inline-flex min-h-11 items-center rounded-full border px-2.5 font-sans text-sm font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors ${
        active
          ? "border-border bg-surface text-foreground"
          : "border-transparent text-foreground-muted hover:text-foreground"
      }`}
    >
      {label}
    </Link>
  );
}
