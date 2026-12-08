import {
  Bot,
  Building2,
  GraduationCap,
  HeartPulse,
  Landmark,
  RadioTower
} from "lucide-react";

const domains = [
  { name: "FinTech", icon: Landmark },
  { name: "EdTech", icon: GraduationCap },
  { name: "Agentic AI", icon: Bot },
  { name: "Healthcare", icon: HeartPulse },
  { name: "Real Estate", icon: Building2 },
  { name: "VoIP & Telecom", icon: RadioTower }
];

export function DomainExpertiseCardBackground() {
  return (
    <div className="relative isolate flex h-full flex-col justify-between gap-5 overflow-hidden p-5 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_110%,var(--glow-2),transparent_65%)]"
      />
      <div className="text-center">
        <h3 className="font-display text-xl font-medium tracking-tight text-foreground sm:text-2xl">
          Domains I’ve built in
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
          Product experience across regulated, real-time, and AI-first systems.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {domains.map(({ name, icon: Icon }) => (
          <span
            key={name}
            className="liquid-chip h-12 flex min-w-0 items-center justify-center leading-0 gap-2 rounded-lg border border-border bg-background/60 px-2.5 py-2 text-sm font-medium text-foreground"
          >
            <Icon
              aria-hidden="true"
              className="size-4 shrink-0 text-highlight-lavender"
            />
            <span>{name}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
