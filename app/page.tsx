import { SeriesFeature } from "./series-feature";
import { SelectedWork } from "./selected-work";
import { ArrowUpRight } from "./arrow-up-right";
/* eslint-disable @next/next/no-img-element -- A fixed-dimension local hero avoids vinext image-runtime dependencies. */
import { SiteNav } from "./site-nav";

export const dynamic = "force-dynamic";

const principles = [
  ["Baseline first", "Start with the simplest credible system, define success, and make added complexity earn its place."],
  ["Bound the tools", "Permissions, data scope, semantic rules, and approval gates are part of the architecture."],
  ["Separate the measures", "Execution, correctness, grounding, routing, latency, and cost should not collapse into one score."],
  ["Learn from failure", "Stable failure patterns are evidence. They should shape the next experiment, not disappear from the story."],
];

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": "https://ajaneeigharo.com/#profile",
  url: "https://ajaneeigharo.com/",
  name: "Ajanee Igharo | Applied AI Engineer",
  isPartOf: { "@id": "https://ajaneeigharo.com/#website" },
  mainEntity: { "@id": "https://ajaneeigharo.com/#person" },
};

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }} />
    <SiteNav label="Main navigation" />
    <main id="main-content">
      <section className="editorial-hero" aria-labelledby="hero-title">
        <div className="hero-image" aria-hidden="true"><img src="/hero-architecture.jpg" width="1024" height="1536" alt="" fetchPriority="high" /></div>
        <div className="hero-copy"><p className="hero-eyebrow">Applied AI Engineer <span>· Boston</span></p><h1 id="hero-title"><span>systems for</span>{" "}<em>real-world</em>{" "}<span>workflows.</span></h1><span className="hero-accent" aria-hidden="true" /><p className="hero-summary">I’m Ajanee Igharo, a Boston-based applied AI engineer. I build and evaluate agent systems for organizational workflows, with a focus on tool use, workflow automation, and human oversight.</p><div className="hero-actions"><a className="hero-primary" href="#work">Explore my work <ArrowUpRight /></a><div><a href="https://github.com/AjaneeI">GitHub <ArrowUpRight /></a><a href="/resume">Resume <ArrowUpRight /></a></div></div></div>
      </section>
      <SeriesFeature />
      <SelectedWork />
      <section className="approach" aria-labelledby="approach-title"><p className="section-kicker">How I work</p><div className="approach-intro"><h2 id="approach-title">I care about what happens after the demo.</h2><p>Useful AI needs a baseline, a boundary, and a way to learn from failure.</p></div><div className="principle-grid">{principles.map(([title, body]) => <article className="principle" key={title}><h3>{title}</h3><p>{body}</p></article>)}</div></section>
      <section className="context" aria-labelledby="context-title"><p className="section-kicker light">Current context</p><div><h2 id="context-title">Applied AI Engineering <em>·</em>{" "}<br />AI for Knowledge Work</h2><div className="context-copy"><p>I joined Stellix as an AI Knowledge Platform Analyst on December 7, 2026. My focus is applied AI systems, enterprise knowledge architecture, and evaluation and reliability.</p><p>From November 2025 through November 2026, I served as AI Programs &amp; Operations Coordinator at the Paul English Applied Artificial Intelligence Institute at UMass Boston. That work gave me a close view of how people learn, adopt, and operationalize AI, and why technical systems must make sense inside the organizations around them.</p></div></div></section>
      <section className="story" id="about" aria-labelledby="about-title"><p className="section-kicker">About</p><div className="story-grid"><h2 id="about-title">Engineering with a wider systems view.</h2><div className="story-copy"><p>My path into applied AI is interdisciplinary: psychology, analytics, information systems, operations, and hands-on system building.</p><p>That mix shapes the questions I ask: Can the system stay inside its boundary? Is its output grounded? What happens when a tool fails? When should a person remain in control? And what evidence would justify the next layer of complexity?</p><p>I am completing an MBA at UMass Boston. It supports my focus on applied AI engineering rather than replacing it.</p><a className="record-index-link" href="/publications">Publications, Speaking &amp; Press</a></div></div></section>
      <section className="contact" id="contact" aria-labelledby="contact-title"><p className="contact-label">Let’s talk</p><h2 id="contact-title">Useful AI.{" "}<br /><em>Clear evidence.</em></h2><div className="contact-actions"><a href="mailto:ajaneeigharo@gmail.com">Email Ajanee <ArrowUpRight /></a><a href="https://www.linkedin.com/in/ajaneeigharo/">LinkedIn <ArrowUpRight /></a><a href="https://github.com/AjaneeI">GitHub <ArrowUpRight /></a></div></section>
    </main>
    <footer className="site-footer"><p>Ajanee Igharo · Applied AI Engineer</p><p>Boston, Massachusetts</p><p><a href="#main-content">Back to top ↑</a></p></footer>
  </>;
}
