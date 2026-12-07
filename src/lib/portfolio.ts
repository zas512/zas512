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
  verdict: {
    contribution:
      "Built the legal CRM across the Next.js dashboard, NestJS API, and Python document-search service.",
    result:
      "Firm teams can manage casework and find relevant documents in the context of a matter.",
    flow: ["Matters & clients", "Case documents", "Matter-scoped search"],
  },
  "veve-stickerverse": {
    contribution:
      "Worked on a Telegram-native sticker marketplace with payment and wallet flows.",
    result:
      "Collectors can discover, buy, and sell NFT stickers inside Telegram.",
    flow: ["Telegram Mini App", "Stars or GRAM", "TON sticker collection"],
  },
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
