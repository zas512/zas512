import { projects } from "@/lib/data";

export const hiringSlugs = [
  "jessiai",
  "signwise-inbox",
  "nexamortgage",
] as const;
export const hiringProjects = hiringSlugs.flatMap((slug) =>
  projects.filter((project) => project.slug === slug),
);

export const projectNotes: Partial<
  Record<
    string,
    {
      contribution: string;
      result: string;
      flow: readonly [string, string, string];
    }
  >
> = {
  jessiai: {
    contribution:
      "Developed the voice-enabled care assistant and integrated emergency alert routing with a live caregiver dashboard.",
    result:
      "Caregivers could get live updates and family members could receive automated emergency alerts.",
    flow: ["Voice & reminders", "Event routing", "Caregiver dashboard"],
  },
  "signwise-inbox": {
    contribution:
      "Designed the full-stack architecture for a unified inbox with live mail sync and task planning.",
    result:
      "Teams could check mail and plan work in one place instead of switching between apps.",
    flow: ["Mail accounts", "Live sync", "Inbox & tasks"],
  },
  nexamortgage: {
    contribution:
      "Refactored loan management workflows and worked on the loan-document AI assistant.",
    result:
      "Delivered a production-ready workflow aligned with U.S. URLA standards.",
    flow: ["Loan documents", "AI assistant", "Loan workflow"],
  },
};
