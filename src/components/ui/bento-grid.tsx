import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef, ComponentType, ReactNode } from "react";

interface BentoGridProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode;
  className?: string;
}

interface BentoCardProps extends ComponentPropsWithoutRef<"div"> {
  name?: string;
  className: string;
  background: ReactNode;
  Icon?: ComponentType<{ className?: string }> | null;
  description?: string;
}

const BentoGrid = ({ children, className, ...props }: BentoGridProps) => {
  return (
    <div
      className={cn("grid w-full grid-cols-3 gap-4 auto-rows-[minmax(17rem,auto)] lg:auto-rows-[minmax(16rem,1fr)]", className)}
      {...props}
    >
      {children}
    </div>
  );
};

const BentoCard = ({
  name,
  className,
  background,
  Icon,
  description,
  ...props
}: BentoCardProps) => (
  <div
    key={name}
    className={cn(
      "group relative isolate col-span-3 flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-300 hover:border-border-strong focus-within:border-border-strong",
      className
    )}
    {...props}
  >
    <div
      className={cn(
        "z-0",
        Icon || name || description
          ? "absolute inset-0"
          : "relative flex flex-1 flex-col [&>*]:grow"
      )}
    >
      {background}
    </div>
    {(Icon || name || description) && (
      <div className="pointer-events-none relative z-10 mt-auto px-5 pt-8 pb-5 sm:px-6">
        <div className="flex max-w-[23rem] flex-col gap-1">
          {Icon ? (
            <Icon className="size-5 text-accent" />
          ) : null}
          {name ? (
            <h3 className="mt-2 font-display text-xl font-medium tracking-tight text-foreground sm:text-2xl">
              {name}
            </h3>
          ) : null}
          {description ? (
            <p className="max-w-lg text-sm leading-relaxed text-foreground-muted font-sans">
              {description}
            </p>
          ) : null}
        </div>
      </div>
    )}
  </div>
);

export { BentoCard, BentoGrid };
