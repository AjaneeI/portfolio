import type { Metadata } from "next";
import { SiteNav } from "../site-nav";
import { siteUrl } from "../insights/articles";
import { groups, type RecordEntry } from "./records";
import "./publications.css";

const name = "Publications, Speaking & Press";
const title = name + " | Ajanee Igharo";
const description = "Ajanee Igharo’s writing on AI evaluation, UMass Boston publications, conference talks, workshops and profiles, with links to original sources.";
const url = siteUrl + "/publications";
export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", siteName: "Ajanee Igharo", images: [siteUrl + "/og.png"] },
  twitter: { card: "summary_large_image", title, description, images: [siteUrl + "/og.png"] },
};
const person = { "@id": siteUrl + "/#person", "@type": "Person", name: "Ajanee Igharo", url: siteUrl };
const schema = {
  "@context": "https://schema.org", "@graph": [
    { "@type": "CollectionPage", "@id": url + "#webpage", name, description, url, about: person,
      isPartOf: { "@id": siteUrl + "/#website" }, mainEntity: groups.map(g => ({ "@id": url + "#" + g.id })) },
    ...groups.map(g => ({ "@type": "ItemList", "@id": url + "#" + g.id, name: g.section, numberOfItems: g.items.length,
      itemListElement: g.items.map((r, i) => ({ "@type": "ListItem", position: i+1, name: r.name,
        url: new URL(r.href,siteUrl).href, description: [r.role,r.source,r.kind].join(" · ") })) })),
  ]
};

function formatDate(iso: string) {
  if (iso.length === 4) return iso;
  return new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: iso.length === 10 ? "numeric" : undefined, timeZone: "UTC" }).format(new Date(iso));
}

function Entry({ item }: { item: RecordEntry }) {
  return <li id={item.anchor} className="record">
    <div className="record-note">
      {item.date && <time dateTime={item.date}>{formatDate(item.date)}</time>}
      <span>{item.kind}</span>
    </div>
    <div>
      <h3><a href={item.href}>{item.name}</a></h3>
      <p>{item.role} · {item.source}</p>
      {item.related && <a className="record-link" href={item.related[1]}>{item.related[0]}</a>}
    </div>
  </li>;
}

export default function PublicationsPage() {
  return <>
    <SiteNav label="Portfolio navigation" />
    <main className="record-page" id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="record-intro">
        <h1>Publications, <br />Speaking <em>&amp; Press.</em></h1>
        <nav aria-label="On this page">{groups.map(group => <a key={group.id} href={"#" + group.id}>{group.section}</a>)}</nav>
      </header>
      {groups.map(group => <section id={group.id} key={group.id} aria-labelledby={group.id + "-heading"}>
        <h2 id={group.id + "-heading"}>{group.section}</h2>
        <ul>{group.items.map(item => <Entry key={item.href} item={item} />)}</ul>
      </section>)}
      <aside aria-label="Professional inquiries">
        <h2>Speaking &amp; media inquiries</h2>
        <a className="record-link" href="mailto:ajaneeigharo@gmail.com">Email Ajanee</a>
      </aside>
    </main>
    <footer className="site-footer"><p>Ajanee Igharo · Applied AI Engineer</p><p>Boston, Massachusetts</p><p><a href="#main-content">Back to top</a></p></footer>
  </>;
}
