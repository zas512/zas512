"use client";
import {
  Archive,
  Bot,
  BrainCircuit,
  Cloud,
  Phone,
  PhoneCall,
  Radio,
  Server,
  Zap,
  type LucideIcon,
} from "lucide-react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import styles from "./tech-stack-marquee.module.css";
import {
  SiAsterisk,
  SiDocker,
  SiEslint,
  SiExpress,
  SiFastapi,
  SiFigma,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiJavascript,
  SiJenkins,
  SiJira,
  SiLangchain,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiRedux,
  SiShadcnui,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiWebrtc,
} from "react-icons/si";

type TechLogo = {
  node: ReactNode;
  title: string;
};

const si = (colorClass: string) => `size-[1.05rem] shrink-0 ${colorClass}`;

function LuGlyph({
  Icon,
  className,
}: Readonly<{ Icon: LucideIcon; className: string }>) {
  return (
    <Icon
      className={`size-[1.05rem] shrink-0 stroke-[1.75] fill-none ${className}`}
      aria-hidden
    />
  );
}

function TechStackRow({
  direction,
  logos,
  label,
  running,
}: Readonly<{
  direction: "left" | "right";
  logos: TechLogo[];
  label: string;
  running: boolean;
}>) {
  return (
    <div className="min-w-0 border-t border-border pt-3">
      <p className="mb-2 text-xs font-medium text-foreground-muted">{label}</p>
      <section
        // biome-ignore lint/a11y/noNoninteractiveTabindex: The named scroll region needs keyboard access.
        tabIndex={0}
        aria-label={`${label} tools`}
        className={`${styles.container} rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}
      >
        <div
          className={styles.track}
          data-direction={direction}
          data-running={running}
          style={
            {
              "--tools-duration": `${Math.max(28, logos.length * 3.2)}s`,
            } as CSSProperties
          }
        >
          {[false, true].map((duplicate) => (
            <ul
              key={String(duplicate)}
              aria-hidden={duplicate || undefined}
              className={styles.sequence}
            >
              {logos.map((item) => (
                <li
                  key={item.title}
                  className="liquid-chip flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-border bg-surface-elevated px-2.5 text-sm font-medium text-foreground"
                >
                  <span aria-hidden="true" className="flex items-center">
                    {item.node}
                  </span>
                  {item.title}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>
    </div>
  );
}

export function BentoTechStackCard() {
  const root = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let inView = false;
    const sync = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = Boolean(entry?.isIntersecting);
      sync();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const rowLanguagesAndFrontend = useMemo<TechLogo[]>(
    () => [
      {
        node: <SiJavascript className={si("text-[#F7DF1E]")} />,
        title: "JavaScript",
      },
      {
        node: <SiTypescript className={si("text-[#3178C6]")} />,
        title: "TypeScript",
      },
      {
        node: <SiPython className={si("text-[#3776AB]")} />,
        title: "Python",
      },
      {
        node: <SiReact className={si("text-[#61DAFB]")} />,
        title: "React.js",
      },
      {
        node: <SiNextdotjs className={si("text-white")} />,
        title: "Next.js",
      },
      {
        node: <SiRedux className={si("text-[#764ABC]")} />,
        title: "Redux",
      },
      {
        node: <SiTailwindcss className={si("text-[#06B6D4]")} />,
        title: "Tailwind CSS",
      },
      {
        node: <SiShadcnui className={si("text-white")} />,
        title: "shadcn/ui",
      },
      {
        node: <SiFigma className={si("text-[#F24E1E]")} />,
        title: "Figma",
      },
    ],
    [],
  );

  const rowBackendAndDatabase = useMemo<TechLogo[]>(
    () => [
      {
        node: <SiNodedotjs className={si("text-[#5FA04E]")} />,
        title: "Node.js",
      },
      {
        node: <SiExpress className={si("text-white")} />,
        title: "Express.js",
      },
      {
        node: <SiFastapi className={si("text-[#009688]")} />,
        title: "FastAPI",
      },
      {
        node: <LuGlyph Icon={Radio} className="stroke-[#22C55E]" />,
        title: "WebSockets",
      },
      {
        node: <SiMongodb className={si("text-[#47A248]")} />,
        title: "MongoDB",
      },
      {
        node: <SiPostgresql className={si("text-[#4169E1]")} />,
        title: "PostgreSQL",
      },
      {
        node: <SiRedis className={si("text-[#FF4438]")} />,
        title: "Redis",
      },
      {
        node: <SiSupabase className={si("text-[#3ECF8E]")} />,
        title: "Supabase",
      },
    ],
    [],
  );

  const rowCloudAndGeneral = useMemo<TechLogo[]>(
    () => [
      {
        node: <LuGlyph Icon={Cloud} className="stroke-[#FF9900]" />,
        title: "AWS",
      },
      {
        node: <LuGlyph Icon={Server} className="stroke-[#FF9900]" />,
        title: "EC2",
      },
      {
        node: <LuGlyph Icon={Archive} className="stroke-[#FF9900]" />,
        title: "S3",
      },
      {
        node: <LuGlyph Icon={Zap} className="stroke-[#FF9900]" />,
        title: "Amplify",
      },
      {
        node: <SiDocker className={si("text-[#2496ED]")} />,
        title: "Docker",
      },
      {
        node: <SiJenkins className={si("text-[#D24939]")} />,
        title: "CI/CD",
      },
      {
        node: <SiGithubactions className={si("text-[#2088FF]")} />,
        title: "GitHub Actions",
      },
      {
        node: <SiGit className={si("text-[#F05032]")} />,
        title: "Git",
      },
      {
        node: <SiGithub className={si("text-white")} />,
        title: "GitHub",
      },
      {
        node: <SiJira className={si("text-[#0052CC]")} />,
        title: "Jira",
      },
      {
        node: <SiWebrtc className={si("text-[#FF6600]")} />,
        title: "WebRTC",
      },
      {
        node: <LuGlyph Icon={Phone} className="stroke-[#E87722]" />,
        title: "FreePBX",
      },
      {
        node: <SiAsterisk className={si("text-[#F68F1E]")} />,
        title: "Asterisk",
      },
      {
        node: <SiLangchain className={si("text-[#2FE6AB]")} />,
        title: "LangChain",
      },
      {
        node: <LuGlyph Icon={Bot} className="stroke-[#10B981]" />,
        title: "OpenAI API",
      },
      {
        node: <LuGlyph Icon={BrainCircuit} className="stroke-[#B794F4]" />,
        title: "Claude API",
      },
      {
        node: <LuGlyph Icon={BrainCircuit} className="stroke-[#22D3EE]" />,
        title: "RAG Pipelines",
      },
      {
        node: <LuGlyph Icon={PhoneCall} className="stroke-[#F97316]" />,
        title: "Twilio Voice",
      },
      {
        node: <LuGlyph Icon={Radio} className="stroke-[#FB923C]" />,
        title: "SIP Trunking",
      },
      {
        node: <SiEslint className={si("text-[#4B32C3]")} />,
        title: "ESLint",
      },
    ],
    [],
  );

  return (
    <div
      ref={root}
      className="flex h-full min-w-0 flex-col gap-4 p-5 sm:p-6 lg:justify-center"
    >
      <div>
        <h3 className="font-display text-xl font-medium tracking-tight text-foreground sm:text-2xl">
          Tools I build with
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
          From interface to API, data, and deployment.
        </p>
      </div>
      <div className="grid min-w-0 gap-3">
        <TechStackRow
          direction="left"
          logos={rowLanguagesAndFrontend}
          label="Languages & frontend"
          running={visible}
        />
        <TechStackRow
          direction="right"
          logos={rowBackendAndDatabase}
          label="Backend & databases"
          running={visible}
        />
        <TechStackRow
          direction="left"
          logos={rowCloudAndGeneral}
          label="Cloud, AI & delivery"
          running={visible}
        />
      </div>
    </div>
  );
}
