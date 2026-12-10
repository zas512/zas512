import { type CSSProperties, useId } from "react";

const routes = [
  {
    title: "voice / realtime",
    events: ["audio.received", "transcript.ready", "dashboard.updated"],
  },
  {
    title: "inbox / sync",
    events: ["message.received", "thread.updated", "inbox.refreshed"],
  },
];

const junctions = [
  {
    x: 298,
    y: 332,
    labelX: 302,
    labelY: 359,
    leader: "v14h16l13 13",
    delay: "1.5s",
  },
  {
    x: 612,
    y: 234,
    labelX: 616,
    labelY: 263,
    leader: "v16h17l13 13",
    delay: "2.7s",
  },
  {
    x: 918,
    y: 126,
    labelX: 712,
    labelY: 35,
    leader: "v-24h-17l-15-15",
    delay: "4s",
  },
];

const trace = "M-36 437H145L250 332H366L464 234H676L784 126H979L1053 52H1180";

export function TerminalHeroTrace() {
  const grid = useId();

  return (
    <>
      <svg
        className="terminal-trace"
        viewBox="0 0 1110 480"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <pattern
            id={grid}
            width="22"
            height="22"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M22 0H0V22"
              fill="none"
              stroke="#557d62"
              strokeOpacity=".16"
            />
          </pattern>
        </defs>
        <rect x="92" y="45" width="1018" height="397" fill={`url(#${grid})`} />
        <g className="terminal-trace-branches">
          <path d="M92 459H178L283 354H389L487 256H685L793 148H988L1062 74H1180" />
          <path d="M-36 417H136L241 312H354L452 214H667L775 106H966L1040 32H1180" />
          <path d="M187 395V370L226 331V298L282 242H389M505 234V271L562 328H752L833 247H962L1042 167H1110M918 126V160L939 181H1004L1058 127H1110" />
          <path d="M440 258H393L362 289H330M804 126V75L825 54H914M984 121V187L1033 236H1120" />
        </g>
        <path className="terminal-trace-track" d={trace} />
        <path
          className="terminal-trace-pulse terminal-trace-halo"
          d={trace}
          pathLength="100"
        />
        <path className="terminal-trace-pulse" d={trace} pathLength="100" />
        {junctions.map(({ x, y, labelX, labelY, leader, delay }, index) => (
          <g
            key={x}
            className="terminal-junction"
            style={{ "--junction-delay": delay } as CSSProperties}
          >
            <path
              className="terminal-junction-leader"
              d={`M${x} ${y}${leader}`}
            />
            <circle cx={x} cy={y} r="7" />
            <circle cx={x} cy={y} r="2.6" />
            <g
              className="terminal-junction-label"
              transform={`translate(${labelX} ${labelY})`}
            >
              <rect width="202" height="52" rx="3" />
              {routes.map((route, pass) => (
                <g key={route.title} data-trace-pass={pass}>
                  <text x="12" y="19" className="terminal-trace-channel">
                    {route.title}
                  </text>
                  <text x="12" y="38" className="terminal-trace-event">
                    {route.events[index]}
                  </text>
                </g>
              ))}
            </g>
          </g>
        ))}
      </svg>
      <div className="terminal-mobile-output" aria-hidden="true">
        {routes.map(({ title, events }, pass) => (
          <div key={title} data-trace-pass={pass}>
            <span>{title}</span>
            <code>{events[2]}</code>
          </div>
        ))}
      </div>
    </>
  );
}
