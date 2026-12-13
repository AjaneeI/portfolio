/* eslint-disable @next/next/no-html-link-for-pages -- Native anchors preserve the established Vinext navigation behavior. */
import type { Metadata } from "next";
import { SiteNav } from "../site-nav";
import { getSeriesState, series } from "./series-config.mjs";
import { workshopDetailsChecked, workshopVenue, type Workshop, type WorkshopRecap } from "./workshops";
import { getWorkshopState } from "./workshop-state.mjs";
import { getWorkshopTime } from "./workshop-clock";
import "./events.css";

const base = "https://ajaneeigharo.com";
const seriesImage = `${base}/applied-ai-in-practice-ap-monogram-hires.webp`;
const founder = { "@type": "Person", "@id": `${base}/#person`, name: series.founder, url: base };
const venueAddress = `${workshopVenue.name}, ${workshopVenue.streetAddress}, ${workshopVenue.addressLocality}, ${workshopVenue.addressRegion} ${workshopVenue.postalCode}`;

export function workshopMetadata(workshop: Workshop, now: number): Metadata {
  const recap = getWorkshopState(workshop, now).isPast ? workshop.recap : undefined;
  const title = recap?.seoTitle ?? `${workshop.name} | ${series.name}`;
  const description = recap?.description ?? workshop.summary;
  const url = `${base}/events/${workshop.id}`;
  const image = { url: seriesImage, width: 1254, height: 1254, alt: "Applied AI in Practice AP monogram" };
  const openGraph = { title, description, url, siteName: series.name, images: [image] };

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: recap ? {
      ...openGraph,
      type: "article",
      authors: [base],
      modifiedTime: recap.dateModified,
      ...(recap.datePublished ? { publishedTime: recap.datePublished } : {}),
    } : { ...openGraph, type: "website" },
    twitter: { card: "summary", title, description, images: [image] },
  };
}

function WorkshopEventLink({ workshop, archived }: { workshop: Workshop; archived: boolean }) {
  return (
    <a href={workshop.registrationUrl} data-workshop-action={archived ? "archive" : "details"} target="_blank" rel="noopener noreferrer">
      {archived ? "View event" : "Event details on Luma"}
    </a>
  );
}

function WorkshopRecapContent({ workshop, recap }: { workshop: Workshop; recap: WorkshopRecap }) {
  const resources = workshop.approvedResources ?? [];
  return (
    <>
      <div className="events-section">
        <section aria-labelledby="workshop-overview">
          <div className="events-heading"><h2 id="workshop-overview">Session overview</h2></div>
          <p className="events-recap-lead">{recap.overview}</p>
          <dl className="events-detail-facts">
            <div><dt>Location</dt><dd>{venueAddress}</dd></div>
          </dl>
          <p className="events-inline-links"><WorkshopEventLink workshop={workshop} archived /></p>
        </section>

        <section className="events-recap-topics" id="topics" aria-labelledby="workshop-topics">
          <div className="events-heading"><h2 id="workshop-topics">Topics explored</h2></div>
          <ul className="events-takeaways">
            {recap.topics.map(topic => <li key={topic}>{topic}</li>)}
          </ul>
        </section>
      </div>

      <section className="events-section events-recap-speakers" aria-labelledby="workshop-speakers">
        <div className="events-heading"><h2 id="workshop-speakers">{workshop.presenters.length === 1 ? "Speaker" : "Speakers"}</h2></div>
        <div className="events-speaker-grid">
          {workshop.presenters.map(presenter => (
            <div className="events-speaker-card" key={presenter.name}>
              <h3>{presenter.displayName ?? presenter.name}</h3>
              <p>{presenter.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {resources.length > 0 && (
        <section className="events-section" aria-labelledby="workshop-resources">
          <div className="events-heading"><h2 id="workshop-resources">Workshop resources</h2></div>
          <ul className="events-resource-list">
            {resources.map(resource => (
              <li key={resource.url}>
                <a href={resource.url}>{resource.title}</a>
                {resource.description && <p>{resource.description}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="events-section events-acknowledgments" aria-labelledby="workshop-acknowledgments">
        <div className="events-heading"><h2 id="workshop-acknowledgments">Acknowledgments</h2></div>
        <p>Thank you to the speakers and workshop contributors. The session took place at the {workshopVenue.name}.</p>
        <div className="events-founder-note">
          <p><a href="/">{series.founder}</a> · Founder &amp; Series Lead</p>
          <p>{series.descriptor}</p>
          <p className="events-inline-links"><a href="/events">Explore the series</a><a href="/#work" data-series-destination="portfolio">Selected engineering work</a><a href="/resume" data-series-destination="resume">Read the résumé</a></p>
        </div>
      </section>
    </>
  );
}

export async function WorkshopDetail({ workshop }: { workshop: Workshop }) {
  const now = await getWorkshopTime();
  const eventState = getWorkshopState(workshop, now);
  const { isArchive } = getSeriesState(now);
  const registrationOpen = !eventState.isPast && !isArchive;
  const hasWaitlist = eventState.actionLabel === "Join waitlist";
  const recap = eventState.isPast ? workshop.recap : undefined;
  const url = `${base}/events/${workshop.id}`;
  const event = {
    "@type": "Event",
    "@id": `${url}#event`,
    url,
    name: workshop.name,
    description: recap?.description ?? workshop.summary,
    startDate: workshop.starts,
    endDate: workshop.ends,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    isAccessibleForFree: true,
    image: seriesImage,
    location: {
      "@type": "Place",
      name: workshopVenue.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: workshopVenue.streetAddress,
        addressLocality: workshopVenue.addressLocality,
        addressRegion: workshopVenue.addressRegion,
        postalCode: workshopVenue.postalCode,
        addressCountry: workshopVenue.addressCountry,
      },
    },
    organizer: founder,
    performer: workshop.presenters.map(presenter => ({ "@type": "Person", name: presenter.name })),
    ...(registrationOpen ? {
      offers: { "@type": "Offer", url: series.calendarUrl, price: 0, priceCurrency: "USD", availability: eventState.availability },
    } : {}),
  };
  const article = recap && {
    "@type": "Article",
    "@id": `${url}#article`,
    url,
    headline: workshop.name,
    description: recap.description,
    image: seriesImage,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    about: { "@id": event["@id"] },
    author: founder,
    publisher: founder,
    dateModified: recap.dateModified,
    ...(recap.datePublished ? { datePublished: recap.datePublished } : {}),
  };
  const breadcrumbs = {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumbs`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: base },
      { "@type": "ListItem", position: 2, name: series.name, item: `${base}/events` },
      { "@type": "ListItem", position: 3, name: workshop.name, item: url },
    ],
  };
  const schema = { "@context": "https://schema.org", "@graph": [event, ...(article ? [article] : []), breadcrumbs] };

  return (
    <>
      <SiteNav label="Workshop navigation" current="events" />
      <main id="main-content" className="events-page events-detail-page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
        <section className="events-hero">
          <div className="events-hero-inner">
            <nav className="events-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/events">{series.name}</a></nav>
            <p className="events-eyebrow">{recap ? "Workshop recap · Boston" : registrationOpen ? "Free hands-on workshop · Boston · Open to all" : "Workshop record · Boston"}</p>
            <h1>{workshop.name}</h1>
            <p className="events-deck">With {recap ? workshop.homeSpeakers : workshop.speakers}</p>
            <p className="events-motto"><time dateTime={workshop.starts}>{workshop.dateLabel}</time> · {workshop.timeLabel}</p>
            {eventState.isPast && <p className="events-byline">This workshop has ended.</p>}
            {registrationOpen && (
              <>
                <p className="events-intro">{workshop.summary}</p>
                <a className="events-primary-cta" href={series.calendarUrl} data-workshop-action="registration" target="_blank" rel="noopener noreferrer">
                  {hasWaitlist ? "Join waitlist" : "Register for this workshop"}
                </a>
              </>
            )}
          </div>
        </section>

        {recap && <WorkshopRecapContent workshop={workshop} recap={recap} />}
        {!recap && (
          <section className="events-section" aria-labelledby="workshop-details">
            <div className="events-heading"><h2 id="workshop-details">Workshop details</h2></div>
            <dl className="events-detail-facts">
              <div>
                <dt>Location</dt>
                <dd>{venueAddress}.{registrationOpen && <> <a href={workshopVenue.directionsUrl}>Venue directions</a></>}</dd>
              </div>
              {registrationOpen && (
                <>
                  <div><dt>Who can attend?</dt><dd>Students, professionals, and community members from all backgrounds. No coding experience is required.</dd></div>
                  <div><dt>Cost</dt><dd>{hasWaitlist ? "Registration is free. Check the series calendar for waitlist availability." : "Registration is free. Check the series calendar for availability."}</dd></div>
                  <div><dt>Preparation</dt><dd>{workshop.preparation}</dd></div>
                </>
              )}
            </dl>
            <p className="events-inline-links"><WorkshopEventLink workshop={workshop} archived={!registrationOpen} /></p>
            {registrationOpen && <p className="events-calendar-note">Event details checked against the organizer’s Luma listing on {workshopDetailsChecked}.</p>}
          </section>
        )}
      </main>
      <footer className="site-footer"><p>{series.founder} · Applied AI Engineer</p><a href="/events">All workshops</a><a href="/#work">Selected work</a></footer>
    </>
  );
}
