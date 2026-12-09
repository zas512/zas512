"use client";
import { ArrowRight, Layers3 } from "lucide-react";
import { useState } from "react";

export function ProjectPreview({
  image,
  title,
  flow,
  tags,
  alt,
}: Readonly<{
  image?: string;
  title: string;
  alt?: string;
  flow?: readonly [string, string, string];
  tags: string[];
}>) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const src = image?.startsWith("https://res.cloudinary.com/")
    ? image.replace("/image/upload/", "/image/upload/f_auto,q_auto,w_800/")
    : undefined;

  return (
    <div className="absolute inset-0 overflow-hidden bg-surface">
      <div
        aria-hidden={loaded || undefined}
        className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_top_right,var(--glow-2),transparent_76%)] px-4"
      >
        {flow ? (
          <div className="w-full max-w-xl text-center">
            <p className="mb-2 font-mono text-[10px] tracking-widest text-accent uppercase">
              Conceptual workflow
            </p>
            <div className="flex items-center justify-center gap-1.5 sm:gap-2">
              {flow.map((step, i) => (
                <div
                  key={step}
                  className="flex min-w-0 items-center gap-1.5 sm:gap-2"
                >
                  {i > 0 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="size-3 shrink-0 text-accent"
                    />
                  )}
                  <span className="rounded-md border border-white/15 bg-black/50 px-2 py-1.5 text-[10px] leading-tight text-white sm:text-[11px] not-dark:border-border not-dark:bg-surface-elevated not-dark:text-foreground">
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div aria-hidden="true" className="text-center">
            <Layers3 className="mx-auto mb-2 size-6 text-accent" />
            <p className="font-mono text-[11px] tracking-wider text-foreground-muted uppercase">
              {tags.slice(0, 2).join(" · ")}
            </p>
          </div>
        )}
      </div>
      {/* Cloudinary serves the correctly sized thumbnail directly; the illustration remains if it fails. */}
      {src && !failed && (
        // biome-ignore lint/performance/noImgElement: Cloudinary handles optimization and the local fallback is immediate.
        <img
          src={src}
          alt={alt ?? `${title} product preview`}
          loading="lazy"
          decoding="async"
          width="800"
          height="340"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 size-full object-cover object-top ${loaded ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </div>
  );
}
