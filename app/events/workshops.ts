type WorkshopPresenter = {
  name: string;
  displayName?: string;
  bio: string;
};

export type WorkshopRecap = {
  seoTitle: string;
  description: string;
  overview: string;
  topics: readonly string[];
  dateModified: string;
  datePublished?: string;
};

type WorkshopResource = {
  title: string;
  url: string;
  description?: string;
};

export type Workshop = {
  id: string;
  day: string;
  month: string;
  dateLabel: string;
  homeDateLabel: string;
  starts: string;
  ends: string;
  timeLabel: string;
  homeTimeLabel: string;
  name: string;
  registrationStatus: "open" | "waitlist";
  registrationUrl: string;
  speakers: string;
  homeSpeakers: string;
  summary: string;
  tags: readonly string[];
  presenters: readonly WorkshopPresenter[];
  preparation: string;
  recap?: WorkshopRecap;
  approvedResources?: readonly WorkshopResource[];
};

export const workshopVenue = {
  name: "Venture Development Center, UMass Boston",
  streetAddress: "Wheatley Peters Hall, 3rd Floor, 100 Morrissey Boulevard",
  addressLocality: "Boston",
  addressRegion: "MA",
  postalCode: "02125",
  addressCountry: "US",
  directionsUrl: "https://vdc.umb.edu/visit/",
};

export const workshops: readonly Workshop[] = [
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
    presenters: [
      {
        name: "Amrutha Killada",
        displayName: "Amrutha “Amu” Killada",
        bio: "Amrutha Killada is a go-to-market leader and educator who helps early-stage technology companies build growth strategies. She previously worked at MIT’s Martin Trust Center for MIT Entrepreneurship.",
      },
    ],
    preparation: "No prior technical experience is required. The event listing carries any preparation updates.",
    recap: {
      seoTitle: "GTM Engineering Workshop Recap | Applied AI in Practice",
      description: "Amrutha Killada’s December 3 workshop in Boston explored how Claude and MCP can support go-to-market strategy and customer acquisition workflows.",
      overview: "Amrutha Killada introduced go-to-market (GTM) engineering through the work of a startup’s first go-to-market hire. The workshop connected the business decisions behind customer acquisition to practical AI workflows using Claude and the Model Context Protocol (MCP).",
      topics: [
        "Identifying potential customers and deciding which groups to prioritize.",
        "Turning that customer understanding into a go-to-market strategy.",
        "Using Claude and MCP to support the design of customer acquisition workflows.",
      ],
      dateModified: "2026-12-12",
    },
    approvedResources: [],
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
    presenters: [
      {
        name: "Alex Turgeon",
        bio: "Alex Turgeon is President of Valere, where he helps organizations adopt AI. He previously served as a Lead Technologist at Booz Allen Hamilton.",
      },
      {
        name: "Logan Reilly",
        bio: "Logan Reilly is Director of Service at Valere and Chief Operating Officer of Dactic. His work spans product discovery and service delivery across technical and business teams.",
      },
    ],
    preparation: "Bring a charged laptop and one task you repeat each week in a class, job, or student organization.",
    recap: {
      seoTitle: "Becoming AI-First Workshop Recap | Applied AI in Practice",
      description: "Alex Turgeon and Logan Reilly’s December 11 workshop in Boston examined context engineering, custom AI skills, and where human review belongs in a workflow.",
      overview: "Alex Turgeon and Logan Reilly explored how the context people give AI systems affects the workflows those systems can support. They designed the session around a demonstration of how an idea becomes a draft specification and an exercise in describing a recurring task as an AI skill.",
      topics: [
        "Redesigning a workflow around how people make decisions and do their work.",
        "Using interviews and observation to capture undocumented knowledge and the reasoning behind a process.",
        "Writing a custom AI skill for a recurring task and deciding where human review belongs.",
      ],
      dateModified: "2026-12-12",
    },
    approvedResources: [],
  },
];

export const workshopDetailsChecked = "December 2, 2026";
