"use client";
import { profile } from "@/lib/data";
import { playSound } from "@/lib/interaction-sound";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Terminal
} from "lucide-react";
import Link from "next/link";
import {
  type CSSProperties,
  type PointerEvent,
  useEffect,
  useId,
  useRef,
  useState
} from "react";
import styles from "./contact.module.css";

const transcript = [
  ["$", "whoami"],
  [">", profile.name],
  [">", "Full-stack / Applied AI"],
  ["$", "status"],
  [">", "Open to remote roles"],
  ["$", "contact --send"]
];

function Wordmark({ id, illuminated = false }: Readonly<{ id: string; illuminated?: boolean }>) {
  return (
    <svg
      viewBox="-34 1 750 136"
      aria-hidden="true"
      className={styles.wordmark}
      data-wordmark=""
    >
      <defs>
        <linearGradient id={illuminated ? `${id}-light` : `${id}-ink`}>
          <stop stopColor="var(--wordmark-start)" />
          <stop offset=".5" stopColor="var(--wordmark-middle)" />
          <stop offset="1" stopColor="var(--wordmark-end)" />
        </linearGradient>
        {!illuminated && (
          <>
            <g id={`${id}-letters`}>
              <path d="M0 8H195V37L51 127H195V158H0V129L144 39H0Z" />
              <path d="M0 158V39C0 19 14 8 35 8H162C183 8 197 20 197 39V158H163V108H34V158ZM34 77H163V39H34Z" transform="translate(220 0)" />
              <path d="M446 8H481V158H446Z" />
              <path d="M510 158V26Q510 8 529 8H553Q563 8 570 17L665 119H674V8H709V141Q709 158 691 158H667Q656 158 649 150L553 47H545V158Z" />
            </g>
            <g id={`${id}-stack`}>
              {[2, 1, 0].map((layer) => (
                <use
                  key={layer}
                  href={`#${id}-letters`}
                  transform={`translate(${layer * -13} ${layer * 10})`}
                  opacity={[1, 1, 0.94][layer]}
                  strokeWidth={[undefined, 2.9, 2.55][layer]}
                />
              ))}
            </g>
          </>
        )}
      </defs>
      <use
        href={`#${id}-stack`}
        fill="none"
        stroke={`url(#${id}-${illuminated ? "light" : "ink"})`}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Contact() {
  const wordmarkId = useId();
  const terminal = useRef<HTMLDivElement>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [copyStatus, setCopyStatus] = useState("");
  const [writing, setWriting] = useState(false);
  useEffect(() => {
    const panel = terminal.current;
    if (!panel || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        if (!motion.matches) setWriting(true);
        observer.disconnect();
      },
      { threshold: 0.25 }
    );
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      clearTimeout(toastTimer.current);
      setCopyStatus("Email address copied.");
      toastTimer.current = setTimeout(() => setCopyStatus(""), 4500);
      playSound("copied");
    } catch {
      clearTimeout(toastTimer.current);
      setCopyStatus(`Couldn't copy automatically. Use ${profile.email}.`);
    }
  }

  function moveLight(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const target = event.currentTarget;
    const box = target.getBoundingClientRect();
    target.style.setProperty("--light-x", `${event.clientX - box.left}px`);
    target.style.setProperty("--light-y", `${event.clientY - box.top}px`);
    target.dataset.lit = "";
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <section
          id="contact"
          className={styles.contact}
          aria-labelledby="contact-title"
        >
          <div className={styles.intro}>
            <h2 id="contact-title">
              Let’s work
              <br />
              together.
            </h2>
            <p>
              I’m based in Pakistan and open to remote full-stack and applied AI
              roles.
            </p>
            <div className={styles.actions}>
              <a className={styles.email} href={`mailto:${profile.email}`}>
                <Mail size={16} aria-hidden="true" /> Email me{" "}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <button
                data-sound="copy"
                className={`liquid-control ${styles.copy}`}
                type="button"
                onClick={copyEmail}
              >
                {copyStatus === "Email address copied." ? (
                  <Check size={16} aria-hidden="true" />
                ) : (
                  <Copy size={16} aria-hidden="true" />
                )}
                {copyStatus === "Email address copied."
                  ? "Copied"
                  : "Copy email"}
              </button>
            </div>
            <output className={copyStatus === "Email address copied." ? `liquid-panel ${styles.copyToast}` : "sr-only"}>
              {copyStatus}
            </output>
            {copyStatus.startsWith("Couldn't") && (
              <p className={styles.copyError}>{copyStatus}</p>
            )}
          </div>

          <div
            ref={terminal}
            className={`liquid-panel ${styles.terminal}`}
            data-writing={writing ? "" : undefined}
            aria-hidden="true"
          >
            <div className={styles.terminalBar}>
              <span>
                <Terminal size={15} /> ~/zain.dev
              </span>
              <span className={styles.terminalLabel}>bash</span>
            </div>
            <div className={styles.transcript}>
              {transcript.map(([prompt, line], index) => (
                <div
                  key={line}
                  className={styles.row}
                  data-command={prompt === "$" ? "" : undefined}
                >
                  <span
                    className={styles.typed}
                    style={
                      {
                        "--delay": `${index * 290}ms`,
                        "--steps": line.length + 2
                      } as CSSProperties
                    }
                  >
                    <span className={styles.prompt}>{prompt}</span>
                    {line}
                    {index === transcript.length - 1 && (
                      <span className={styles.caret} />
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
        <div className={styles.footerLine}>
          <nav aria-label="Footer links" className={styles.links}>
            {profile.socials
              .filter(({ label }) => label !== "Email")
              .map(({ label, href }) => (
                <Link key={label} href={href} target="_blank">
                  {label} <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              ))}
          </nav>
          <Link className={styles.back} href="#hero">
            Back to top <ArrowUp size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div
        className={styles.signature}
        onPointerMove={moveLight}
        onPointerLeave={(event) => delete event.currentTarget.dataset.lit}
      >
        <span className="sr-only">Zain</span>
        <Wordmark id={wordmarkId} />
        <div className={styles.spotlight}>
          <Wordmark id={wordmarkId} illuminated />
        </div>
      </div>
    </footer>
  );
}
