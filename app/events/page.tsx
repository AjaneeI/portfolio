/* eslint-disable @next/next/no-img-element -- Render the local high-resolution AP restoration directly. */
/* eslint-disable @next/next/no-html-link-for-pages -- Native anchors preserve the established Vinext navigation behavior. */
import type { Metadata } from "next";
import { SiteNav } from "../site-nav";
import { workshops, type Workshop } from "./workshops";
import { getWorkshopState, partitionWorkshops } from "./workshop-state.mjs";
import { getWorkshopTime } from "./workshop-clock";
import { getSeriesState, series } from "./series-config.mjs";
import "./events.css";

export const dynamic = "force-dynamic";
const base = "https://ajaneeigharo.com";
const url = base + "/events";
const title = "Applied AI in Practice | Founded by Ajanee Igharo";
const description = "Explore Boston AI workshops and session recaps from Applied AI in Practice, an independent educational series founded by Ajanee Igharo.";
const mark = "/applied-ai-in-practice-ap-monogram-hires.webp";
const universityFeature = "https://www.umb.edu/news/recent-news/mba-student-led-ai-workshop-and-speaker-series-coming-to-umass-boston/";

export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: "/events" },
  openGraph: { title, description, url, type: "website", images: [{ url: mark, width: 1254, height: 1254, alt: "Applied AI in Practice AP monogram" }] },
  twitter: { card: "summary", title, description, images: [mark] },
};

function structuredData(records: readonly Workshop[]) {
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "CollectionPage", "@id": url + "#webpage", url, name: series.name, description,
      inLanguage: "en-US", isPartOf: { "@id": base + "/#website" }, creator: { "@id": base + "/#person" },
      mainEntity: { "@id": url + "#workshops" }, about: { "@type": "Thing", name: series.name, description: series.descriptor } },
    { "@type": "ItemList", "@id": url + "#workshops", name: "Applied AI in Practice workshops",
      itemListElement: records.map((workshop, index) => ({ "@type": "ListItem", position: index + 1, name: workshop.name, url: url + "/" + workshop.id })) },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: base },
      { "@type": "ListItem", position: 2, name: series.name, item: url },
    ] },
  ] };
}

function WorkshopList({ records, now }: { records: readonly Workshop[]; now: number }) {
  return <div className="events-workshop-list">{records.map(workshop => {
    const state = getWorkshopState(workshop, now);
    return <article className="events-workshop" id={workshop.id} key={workshop.id}>
      <div className="events-date-block" aria-hidden="true"><span>{workshop.month}</span><strong>{workshop.day}</strong><span>{workshop.starts.slice(0, 4)}</span></div>
      <div className="events-workshop-content">
        <p className="events-workshop-date"><time dateTime={workshop.starts}>{workshop.dateLabel}</time></p>
        <h3><a href={"/events/" + workshop.id}>{workshop.name}</a></h3>
        <p className="events-speakers">With {workshop.speakers}</p>
        <p>{state.isPast ? "A permanent summary of the workshop’s focus, speakers, and key concepts." : workshop.summary}</p>
        <ul className="events-tag-list" aria-label="Workshop topics">{workshop.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        <div className="events-inline-links">
          <a className="events-details-link" href={"/events/" + workshop.id}>{state.isPast ? "Read workshop recap" : "Workshop details"}</a>
          {!state.isPast && <a className="events-details-link" href={series.calendarUrl} data-workshop-action="registration" target="_blank" rel="noopener noreferrer">Register via the calendar</a>}
          <a className="events-subtle-link" href={workshop.registrationUrl} data-workshop-action="archive" target="_blank" rel="noopener noreferrer">View event</a>
        </div>
      </div>
    </article>;
  })}</div>;
}

export default async function EventsPage() {
  const now = await getWorkshopTime();
  const { isArchive } = getSeriesState(now);
  const { upcoming, past } = partitionWorkshops(workshops, now);
  const publicRecaps = past.filter(workshop => workshop.recap);
  return <>
    <SiteNav label="Events navigation" current="events" />
    <main id="main-content" className="events-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(isArchive ? past : [...upcoming, ...past])).replace(/</g, "\\u003c") }} />
      <section className="events-hero" aria-labelledby="events-title">
        <div className="events-hero-inner events-hero-grid"><div>
          <p className="events-eyebrow">{isArchive ? "Historical archive" : "Independent. Experiential. Founder-led."}</p>
          <h1 id="events-title">Applied AI <em>in Practice.</em></h1>
          <p className="events-deck">{series.tagline}</p>
          <p className="events-intro">{series.descriptor} Bringing students, professionals, and industry practitioners together through hands-on workshops and meaningful professional engagement.</p>
          <p className="events-byline"><a href="#founder">Ajanee Igharo · Founder &amp; Series Lead</a></p>
          <a className="events-primary-cta" href={isArchive ? "#past-workshops" : series.calendarUrl} {...(!isArchive ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{isArchive ? "Explore the workshop archive" : "Explore the series calendar"}</a>
        </div><div className="events-identity-art"><img src={mark} alt="Applied AI in Practice AP monogram" width="1254" height="1254" fetchPriority="high" /></div></div>
      </section>
      <nav className="events-section-nav" aria-label="On this page">
        {!isArchive && <a href="#programming">Programming</a>}<a href="#past-workshops">Workshop archive</a><a href="#recognition">Impact &amp; recognition</a><a href="#founder">Founder</a>{publicRecaps.length > 0 && <a href="#resources">Resources</a>}<a href="#inquiries">{isArchive ? "Contact" : "Collaborate"}</a>
      </nav>

      <section className="events-section events-mission" aria-labelledby="mission-title">
        <p className="events-section-label">The purpose</p><div className="events-editorial-grid"><h2 id="mission-title">From understanding AI<br /> to putting it to work.</h2><div><p>Bridge the gap between AI education and industry practice by creating meaningful opportunities for experiential learning, professional development, and direct engagement with industry practitioners.</p><p>The series connects practical exploration with the people building and applying these systems. Sessions welcome different disciplines and starting points, with an emphasis on useful questions and human judgment.</p></div></div>
      </section>

      {!isArchive && <section className="events-section events-programming" id="programming" aria-labelledby="programming-title">
        <div className="events-heading"><p className="events-section-label">Programming through May 2027</p><h2 id="programming-title">A place to learn.<br />A reason to connect.</h2><p>Find newly announced sessions and registration details on the official Luma calendar. This programming chapter runs through May 2027; the workshop archive preserves the work beyond it.</p></div>
        {now < Date.parse("2027-02-10T14:00:00-05:00") && <article className="events-workshop" aria-labelledby="moore-event-title">
          <div className="events-date-block" aria-hidden="true"><span>FEB</span><strong>10</strong><span>2027</span></div>
          <div className="events-workshop-content">
            <p className="events-workshop-date"><time dateTime="2027-02-10T13:00:00-05:00">Wednesday, February 10, 2027 · 1–2 p.m. ET</time></p>
            <h3 id="moore-event-title">Shaping the AI Economy: A Fireside Chat with State Senator Michael Moore</h3>
            <p className="events-speakers">Moderated by Ajanee Igharo, Founder &amp; Series Lead</p>
            <p>A conversation about Massachusetts AI policy, responsible innovation, entrepreneurship, economic development and workforce opportunities, followed by audience Q&amp;A.</p>
            <p>Venture Development Center, UMass Boston · Wheatley Peters Hall, 3rd Floor · 100 Morrissey Boulevard, Boston.</p>
            <p>Free and open to the public. Please register in advance. Admission is subject to venue occupancy and applicable university safety requirements.</p>
            <div className="events-inline-links"><a className="events-details-link" href={series.calendarUrl} data-workshop-action="registration" target="_blank" rel="noopener noreferrer">Event details &amp; free registration</a></div>
          </div>
        </article>}
        {upcoming.length > 0 ? <section id="upcoming-workshops" aria-labelledby="events-upcoming-title"><h3 id="events-upcoming-title" className="events-subheading">Upcoming workshops</h3><WorkshopList records={upcoming} now={now} /></section> : <p className="events-empty-state">Explore upcoming events and registration details in the calendar below.</p>}
        <div className="events-calendar-frame"><iframe src="https://luma.com/embed/calendar/cal-Hn5j7FxO7A7Ensp/events" title="Applied AI in Practice live calendar of upcoming workshops" width="100%" height="620" loading="lazy" allowFullScreen /></div>
        <p className="events-calendar-note">If the calendar does not load, <a href={series.calendarUrl} target="_blank" rel="noopener noreferrer">open the official Luma calendar</a>.</p>
      </section>}

      <section className="events-section" id="past-workshops" aria-labelledby="events-past-title">
        <div className="events-heading"><p className="events-section-label">Workshop archive</p><h2 id="events-past-title">Ideas worth returning to.</h2><p>Explore the people, questions, and educational concepts behind completed sessions in Boston.</p></div><WorkshopList records={past} now={now} />
      </section>

      <section className="events-section events-recognition" id="recognition" aria-labelledby="recognition-title">
        <div className="events-heading"><p className="events-section-label">Impact &amp; recognition</p><h2 id="recognition-title">Interest, documented.<br />Leadership, recognized.</h2></div>
        <div className="events-impact-intro"><h3>Two inaugural workshops. One dated snapshot.</h3><p>As of <time dateTime="2026-12-02">December 2, 2026</time>, the December 3 and December 11 workshops had 200 active RSVPs from 167 unique people.</p></div>
        <dl className="events-metrics"><div><dt>Going registrations</dt><dd>120</dd></div><div><dt>Waitlist registrations</dt><dd>80</dd></div><div><dt>Active RSVPs</dt><dd>200</dd></div><div><dt>Unique registrants</dt><dd>167</dd></div></dl>
        <p className="events-evidence-note">Registration snapshot, not attendance. Active RSVPs combine going and waitlist registrations across both events; one person may register for both. Actual attendance and educational outcomes are not established by these figures.</p>
        <div className="events-coverage-list"><article className="events-press"><p className="events-section-label">University coverage</p><h3><a href={universityFeature} target="_blank" rel="noopener noreferrer">MBA Student-Led AI Workshop and Speaker Series Coming to UMass Boston</a></h3><p className="events-press-meta">UMass Boston News · <time dateTime="2026-11-23">November 23, 2026</time></p><p>UMass Boston’s Office of Communications featured the series and Ajanee’s founder leadership. The series remains independently founded and led.</p></article><article className="events-press"><p className="events-section-label">Community visibility</p><h3><a href="https://www.linkedin.com/posts/startup-boston_looking-for-something-to-plug-into-this-week-activity-7533161008530505728-Ph2V" target="_blank" rel="noopener noreferrer">Startup Boston community event roundup</a></h3><p>A community calendar mention connecting the workshops with Boston’s broader startup and technology community.</p></article></div>
      </section>

      <section className="events-section events-founder" id="founder" aria-labelledby="founder-title">
        <p className="events-section-label">Founder &amp; Series Lead</p><div className="events-editorial-grid"><div><h2 id="founder-title">Ajanee Igharo</h2><p className="events-founder-role">Applied AI Engineer</p></div><div><p>Ajanee founded Applied AI in Practice to connect AI education with industry practice through experiential learning and direct engagement with practitioners.</p><p>Her engineering work explores agent systems, evaluation, workflow automation, and human oversight. The series is one expression of that practical, human-centered approach.</p><div className="events-founder-links"><a href="/#work" data-series-destination="portfolio">Explore technical work</a><a href="/work/agentic-analytics-lab" data-series-destination="project">Agentic Analytics Lab</a><a href="/resume" data-series-destination="resume">Read the résumé</a><a href="/publications#press">Press &amp; profiles</a><a href="https://www.linkedin.com/in/ajaneeigharo/" target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a></div>{series.organizationLinkedInUrl && <p><a href={series.organizationLinkedInUrl}>Applied AI in Practice on LinkedIn</a></p>}</div></div>
      </section>

      {publicRecaps.length > 0 && <section className="events-section" id="resources" aria-labelledby="resources-title">
        <div className="events-heading"><p className="events-section-label">Educational resources</p><h2 id="resources-title">Keep the useful ideas close.</h2><p>Curated workshop summaries offer a public starting point for revisiting the series’ educational themes.</p></div>
        <div className="events-resource-grid">{publicRecaps.map(workshop => <article key={workshop.id}><p className="events-section-label">Workshop summary</p><h3>{workshop.name}</h3><p>{workshop.recap?.description}</p><a href={"/events/" + workshop.id + "#topics"}>Read the session concepts</a></article>)}</div>
      </section>}

      <section className="events-section events-inquiries" id="inquiries" aria-labelledby="inquiries-title">
        <div className="events-heading"><p className="events-section-label">{isArchive ? "Stay connected" : "Thoughtful collaboration"}</p><h2 id="inquiries-title">{isArchive ? "Continue the conversation." : "Bring something useful to the room."}</h2><p>{isArchive ? "For questions about the archive, media inquiries, or Ajanee’s professional work, use the existing contact below." : "For speaker participation, institutional collaboration, sponsorship, or media inquiries, contact Ajanee directly. Programming commitments extend through May 2027."}</p></div>
        <div className="events-inquiry-links">{!isArchive && <><a href="mailto:ajaneeigharo@gmail.com?subject=Applied%20AI%20in%20Practice%20-%20Speaker%20inquiry" data-contact-purpose="speaker">Speaker participation</a><a href="mailto:ajaneeigharo@gmail.com?subject=Applied%20AI%20in%20Practice%20-%20Institutional%20collaboration" data-contact-purpose="collaboration">Institutional collaboration</a><a href="mailto:ajaneeigharo@gmail.com?subject=Applied%20AI%20in%20Practice%20-%20Sponsorship%20inquiry" data-contact-purpose="sponsorship">Sponsorship inquiries</a></>}<a href="mailto:ajaneeigharo@gmail.com?subject=Applied%20AI%20in%20Practice%20-%20Media%20inquiry" data-contact-purpose="media">Media inquiries</a><a href="mailto:ajaneeigharo@gmail.com">Email Ajanee</a></div>
      </section>

      <section className="events-section events-faq" aria-labelledby="events-faq-title">
        <div className="events-heading"><p className="events-section-label">Common questions</p><h2 id="events-faq-title">Good to know.</h2></div><div className="events-faq-list"><article className="events-faq-item"><h3>Who is behind the series?</h3><p>{series.name} is an independent, founder-led experiential AI education series. Ajanee Igharo is its Founder &amp; Series Lead.</p></article><article className="events-faq-item"><h3>Who are the workshops for?</h3><p>The inaugural workshops welcomed students, professionals, and community members from different backgrounds. No prior coding experience was required.</p></article><article className="events-faq-item"><h3>Where did the inaugural workshops take place?</h3><p>Venture Development Center, Wheatley Peters Hall, 3rd Floor, UMass Boston, 100 Morrissey Boulevard, Boston, Massachusetts.</p></article><article className="events-faq-item"><h3>{isArchive ? "What does the archive preserve?" : "How do I register?"}</h3><p>{isArchive ? "Permanent workshop recaps, verified recognition, educational summaries, and founder leadership. The archive does not imply ongoing programming." : <>Use the <a href={series.calendarUrl} target="_blank" rel="noopener noreferrer">official Luma calendar</a> for newly announced sessions and registration details.</>}</p></article></div>
      </section>
    </main><footer className="site-footer"><p>Ajanee Igharo · Applied AI Engineer</p><p>Boston, Massachusetts</p><p><a href="#main-content">Back to top</a></p></footer>
  </>;
}
