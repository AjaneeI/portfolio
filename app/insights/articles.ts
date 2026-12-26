export const siteUrl = "https://ajaneeigharo.com";
export const article = {
  slug: "joy-buolamwini-enterprise-ai-evaluation",
  title: "What Joy Buolamwini’s Research Teaches Us About Evaluating Enterprise AI",
  description: "Ajanee Igharo connects Joy Buolamwini and Timnit Gebru’s Gender Shades research to enterprise AI agent evaluation, reliability, and accountability.",
  datePublished: "2026-12-17",
  byline: "By Ajanee Igharo | Applied AI Engineering",
  introduction: [
    "An AI system can perform well on average and still fail the people, tasks or environments that matter most.",
    "In their 2018 study, Gender Shades, Joy Buolamwini and Timnit Gebru evaluated commercial gender-classification systems and identified substantial performance disparities across demographic groups. The research demonstrated why aggregate accuracy alone can provide an incomplete picture of system reliability.",
    "That lesson extends beyond facial analysis. It raises an important question for enterprise AI engineering: are we evaluating systems at the level where failures actually occur?",
  ],
  sections: [
    {
      heading: "Average performance is not enough",
      paragraphs: [
        "An enterprise AI agent might reliably retrieve information while struggling to interpret unfamiliar terminology, respect permissions or produce grounded answers for particular workflows.",
        "A single aggregate score can obscure those differences.",
        "Evaluation should distinguish between:",
      ],
      bullets: [
        "Task completion and factual correctness.",
        "Evidence quality and source grounding.",
        "Tool execution and permission compliance.",
        "Performance across different users, tasks and operating conditions.",
      ],
    },
    {
      heading: "Building accountability into the architecture",
      paragraphs: [
        "My work on the Agentic Analytics Lab explores how alternative AI execution strategies can address repeatable failure patterns.",
        "Rather than relying exclusively on an overall benchmark score, the project separates dimensions of execution and evaluation, using synthetic data and controlled experiments.",
        "The project is not a demographic fairness study, nor does it establish production-level reliability. Its relevance is methodological: meaningful evaluation requires understanding where failures occur, under which conditions, and what evidence supports an improvement.",
      ],
      bullets: [],
    },
    {
      heading: "From AI performance to AI accountability",
      paragraphs: [
        "Organizations adopting AI should establish clear evaluation criteria before deployment, document limitations and maintain appropriate human oversight.",
        "The goal should not simply be to demonstrate that an AI system works. It should be to understand when it works, when it fails, and what those failures mean for the people who depend on it.",
      ],
      bullets: [],
    },
  ],
  references: [
    { title: "Joy Buolamwini and Timnit Gebru, Gender Shades: Intersectional Accuracy Disparities in Commercial Gender Classification (2018)", url: "https://proceedings.mlr.press/v81/buolamwini18a.html" },
    { title: "Agentic Analytics Lab", url: "https://ajaneeigharo.com/work/agentic-analytics-lab" },
  ],
} as const;
export const articlePath = "/insights/" + article.slug;
export const articleUrl = siteUrl + articlePath;
