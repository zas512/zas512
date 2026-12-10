const previews = {
  jessiai: {
    kind: "trace",
    file: "voice.events",
    lines: ["Audio received", "Transcript ready", "Caregiver dashboard"],
  },
  "signwise-inbox": {
    kind: "diff",
    file: "inbox.sync",
    lines: [
      "Connect mail accounts",
      "Sync inbox threads",
      "Update inbox tasks",
    ],
  },
  nexamortgage: {
    kind: "checklist",
    file: "loan.workflow",
    lines: ["Loan documents", "URLA requirements", "Loan workflow"],
  },
} as const;

export function TerminalProjectPreview({ slug }: Readonly<{ slug: string }>) {
  if (!Object.hasOwn(previews, slug)) return null;

  const { kind, file, lines } = previews[slug as keyof typeof previews];

  return (
    <div data-terminal-project={kind} aria-hidden="true">
      <div className="terminal-project-file">{file}</div>
      <div className="terminal-project-flow">
        {lines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </div>
      <svg
        className="terminal-project-diagram"
        aria-hidden="true"
        viewBox="0 0 148 90"
        fill="none"
      >
        {kind === "trace" ? (
          <>
            <path d="M4 47h18l6-9 9 20 9-42 12 63 10-46 8 26 7-12h28l9-10h24" />
            <path
              d="M4 22h18l10-10h24m27 61h23l10-10h28"
              className="terminal-diagram-secondary"
            />
            <circle cx="46" cy="16" r="3.5" />
            <circle cx="111" cy="47" r="3.5" />
            <circle cx="140" cy="37" r="3.5" />
          </>
        ) : kind === "diff" ? (
          <>
            <path d="M142 45h-39L82 24H42M103 45 82 67H42M103 45H42" />
            <rect x="10" y="15" width="32" height="18" rx="2" />
            <rect x="10" y="36" width="32" height="18" rx="2" />
            <rect x="10" y="58" width="32" height="18" rx="2" />
            <path
              d="M17 24h18m-18 21h13m-13 22h16"
              className="terminal-diagram-secondary"
            />
            <circle cx="104" cy="45" r="4" />
          </>
        ) : (
          <>
            <path
              d="M21 64H5m116-42h22m-22 12h15m-15 36h22"
              className="terminal-diagram-secondary"
            />
            <path d="M35 11h65l16 16v50H35ZM100 11v16h16M51 34h7v7h-7zm0 13h7v7h-7zm0 13h7v7h-7zM67 37h33M67 50h26M67 63h33" />
            <path
              d="m48 50 5 4 7-10m-12 19 5 4 7-10"
              className="terminal-diagram-amber"
            />
          </>
        )}
      </svg>
    </div>
  );
}
