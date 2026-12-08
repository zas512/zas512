import { Braces, CheckCircle2, GitPullRequest } from "lucide-react";

const delivery = [
  { label: "Build", icon: Braces },
  { label: "Review", icon: GitPullRequest },
  { label: "Ship", icon: CheckCircle2 }
];

export function CollaborationBoxCard() {
  return (
    <div data-delivery-surface="" className="relative isolate flex h-full flex-col justify-between gap-6 p-5 sm:p-6">
      <div className="text-center">
        <h3 className="font-display text-xl font-medium tracking-tight text-foreground sm:text-2xl">
          Production-ready software
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
          Small releases, fast reviews, clean code.
        </p>
      </div>
      <div aria-label="Delivery workflow" className="grid grid-cols-3 gap-2">
        {delivery.map(({ label, icon: Icon }, index) => (
          <span
            key={label}
            className={`liquid-chip flex min-w-0 flex-col gap-2 items-center justify-center rounded-xl border px-2.5 py-3 text-sm ${index === 2 ? "border-accent/35 bg-accent-soft text-accent" : "border-border bg-surface-elevated text-foreground-muted"}`}
          >
            <Icon aria-hidden="true" className="size-4" />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
