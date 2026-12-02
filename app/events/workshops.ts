export const workshops = [
  {
    id: "gtm-engineering",
    day: "03",
    month: "DEC",
    dateLabel: "Thursday, December 3, 2026",
    homeDateLabel: "Thu · Dec 3, 2026",
    starts: "2026-12-03T15:30:00-05:00",
    ends: "2026-12-03T16:45:00-05:00",
    timeLabel: "3:30–4:45 PM ET",
    homeTimeLabel: "3:30–4:45 PM ET",
    name: "GTM Engineering: Building AI-Powered Workflows with Claude & MCP",
    registrationStatus: "open",
    registrationUrl: "https://luma.com/1sts0xgz",
    speakers: "Amrutha “Amu” Killada",
    homeSpeakers: "Amrutha “Amu” Killada",
    summary:
      "Explore an emerging career combining AI, business, marketing, and technology. Practice identifying potential customers, creating a go-to-market strategy, and building AI-enabled customer acquisition workflows.",
    tags: ["Hands-on", "AI for business", "AI careers", "No coding required"],
  },
  {
    id: "becoming-ai-first",
    day: "11",
    month: "DEC",
    dateLabel: "Friday, December 11, 2026",
    homeDateLabel: "Fri · Dec 11, 2026",
    starts: "2026-12-11T12:00:00-05:00",
    ends: "2026-12-11T13:30:00-05:00",
    timeLabel: "12:00–1:30 PM ET",
    homeTimeLabel: "12–1:30 PM ET",
    name: "Becoming AI-First: Context Engineering, AI Agents & Custom Skills",
    registrationStatus: "waitlist",
    registrationUrl: "https://luma.com/gzrgw7b0",
    speakers: "Alex Turgeon and Logan Reilly of Valere",
    homeSpeakers: "Alex Turgeon and Logan Reilly",
    summary:
      "Learn why the context behind a workflow matters. See how teams capture tacit knowledge, turn it into useful specifications, and design an AI skill for a recurring task through a live demo and hands-on practice.",
    tags: ["Hands-on", "AI workflows", "AI for business", "No coding required"],
  },
] as const;

export type Workshop = (typeof workshops)[number];
export const workshopDetailsChecked = "December 2, 2026";
