"use client";

import { profile } from "@/lib/data";
import { Check, Copy, Mail } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [copyStatus, setCopyStatus] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus("Email address copied.");
    } catch {
      setCopyStatus(`Couldn’t copy automatically. Use ${profile.email}.`);
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-24 border-t border-border py-14 md:py-20"
    >
      <div className="rounded-2xl border border-border bg-surface p-6 sm:p-9">
        <p className="font-mono text-xs tracking-widest text-accent uppercase">
          Contact
        </p>
        <h2
          id="contact-title"
          className="mt-3 font-display text-3xl tracking-tight sm:text-4xl"
        >
          Let’s talk about your team.
        </h2>
        <p className="mt-3 max-w-lg text-base leading-relaxed text-foreground-muted">
          I’m based in Pakistan and open to remote full-stack engineering roles.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <a
            href={`mailto:${profile.email}`}
            className="portfolio-action bg-foreground text-background hover:opacity-85"
          >
            <Mail aria-hidden="true" className="size-4" /> Email Zain
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="portfolio-action cursor-pointer border border-border-strong hover:border-accent"
          >
            {copyStatus === "Email address copied." ? (
              <Check aria-hidden="true" className="size-4" />
            ) : (
              <Copy aria-hidden="true" className="size-4" />
            )}{" "}
            Copy email
          </button>
          {profile.socials
            .filter((social) => social.label !== "Email")
            .map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="portfolio-action border border-border-strong hover:border-accent"
              >
                {social.label}
              </a>
            ))}
        </div>
        {copyStatus && (
          <p role="status" className="mt-3 text-sm text-foreground-muted">
            {copyStatus}
          </p>
        )}
      </div>
    </section>
  );
}
