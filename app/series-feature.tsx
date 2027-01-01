/* eslint-disable @next/next/no-img-element -- Approved local PNG mark; no remote image dependency. */
import { workshops } from "./events/workshops";
import { getWorkshopState, partitionWorkshops } from "./events/workshop-state.mjs";
import { getWorkshopTime } from "./events/workshop-clock";
import { getSeriesState, series } from "./events/series-config.mjs";

export async function SeriesFeature() {
  const now = await getWorkshopTime();
  const partitioned = partitionWorkshops(workshops, now);
  const upcoming = getSeriesState(now).isArchive ? [] : partitioned.upcoming;
  const hasMooreEvent = !getSeriesState(now).isArchive && now < Date.parse("2027-02-10T14:00:00-05:00");
  const past = partitioned.past;
  const sessions = upcoming.length ? upcoming : past.slice(0, 2);
  return (
    <section className="series-showcase" id="series" aria-labelledby="series-title">
      <div className="series-frame">
        <div className="series-identity">
          <img src="/applied-ai-in-practice-ap-monogram-hires.webp" alt="" width="1254" height="1254" loading="lazy" />
        </div>
        <div className="series-description">
          <p className="series-kicker">{hasMooreEvent || upcoming.length ? "Upcoming · Founder-led series" : "Founder-led series"}</p>
          <h2 id="series-title">Applied AI in Practice</h2>
          <p className="series-tagline">{series.tagline}</p>
          <p className="series-credit">Founded &amp; led by Ajanee Igharo</p>
          <p className="series-press"><a href="https://www.umb.edu/news/recent-news/mba-student-led-ai-workshop-and-speaker-series-coming-to-umass-boston/#:~:text=The%20Applied%20AI%20in%20Practice%20workshop%20and%20speaker%20series%20was%20created" target="_blank" rel="noopener noreferrer" aria-label="Featured in UMass Boston News (opens in a new tab)">Featured in UMass Boston News</a></p>
        </div>
        <div className="series-events">
          {hasMooreEvent && <>
            <h3 className="series-events-title">Upcoming event</h3>
            <article className="series-event" aria-labelledby="home-moore-title" style={{ gridColumn: "1 / -1" }}>
              <div className="series-event-date"><time dateTime="2027-02-10T13:00:00-05:00">Wed · Feb 10, 2027</time><small>1–2 PM ET</small></div>
              <div className="series-event-detail">
                <h4 id="home-moore-title">Shaping the AI Economy: A Fireside Chat with State Senator Michael Moore</h4>
                <p>Moderated by Ajanee Igharo · Venture Development Center, UMass Boston</p>
                <p>Free and open to the public · AI policy, innovation and workforce opportunities</p>
                <a href={series.calendarUrl} data-workshop-action="registration" target="_blank" rel="noopener noreferrer" aria-label="Free registration via the series calendar: Shaping the AI Economy (opens in a new tab)">Event details &amp; free registration</a>
              </div>
            </article>
          </>}
          <h3 className="series-events-title">{upcoming.length ? "Upcoming workshops" : "Past workshop recaps"}</h3>
          {sessions.map((session) => {
            const state = getWorkshopState(session, now);
            const dateTime = session.starts.slice(0, 10);
            return (
            <article className="series-event" key={dateTime} aria-labelledby={`session-${dateTime}`}>
              <div className="series-event-date">
                <time dateTime={dateTime}>{session.homeDateLabel}</time>
                <small>{session.homeTimeLabel}</small>
              </div>
              <div className="series-event-detail">
                <h4 id={`session-${dateTime}`}>{session.name}</h4>
                <p>With {session.homeSpeakers}</p>

                  <a href={state.isPast ? `/events/${session.id}` : series.calendarUrl} data-workshop-action={state.isPast ? "archive" : "registration"} {...(!state.isPast ? { target: "_blank", rel: "noopener noreferrer" } : {})} aria-label={`${state.isPast ? "Read recap" : state.actionLabel}: ${session.name}${state.isPast ? "" : " (opens in a new tab)"}`}>
                    {state.isPast ? "Read recap" : state.actionLabel} <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 13 13 3M3 3h10v10" /></svg>
                  </a>

              </div>
            </article>
          ); })}
          <a className="series-calendar-link" href="/events">
            Explore the series <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 13 13 3M3 3h10v10" /></svg>
          </a>
        </div>
      </div>
    </section>
  );
}
