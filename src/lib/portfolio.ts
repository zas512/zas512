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
  staypak: {
    contribution:
      "Built an Angular web app, an Expo mobile app, and a NestJS API for the same marketplace.",
    result:
      "Guests can browse the marketplace interface, while hosts have dedicated views for listings and booking requests.",
    flow: ["Find a stay", "Review listing", "Request booking"],
  },
  typeforge: {
    contribution:
      "Built the typing modes, virtual keyboard, sound controls, and live performance tracking.",
    result:
      "Users can practice with different test modes and see their speed and accuracy during the session.",
    flow: ["Choose mode", "Type", "Review results"],
  },
  carecall: {
    contribution:
      "Built a sample check-in dashboard and prototyped the voice and SMS integration in NestJS.",
    result:
      "The demo roster shows how a care team could review pending, completed, and escalated check-ins.",
    flow: ["Schedule check-in", "Review call status", "Escalate if needed"],
  },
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
