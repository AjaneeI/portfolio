import type { Metadata } from "next";
import { SiteNav } from "../site-nav";
import { article, articlePath, articleUrl, siteUrl } from "./articles";
import { ArrowUpRight } from "../arrow-up-right";
import "./insights.css";

const title = "Research & Insights | Ajanee Igharo";
const description = "Research commentary and independent insights on applied AI engineering, agent evaluation, accountability, and AI governance by Ajanee Igharo.";
const url = siteUrl + "/insights";
export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: url },
  authors: [{ name: "Ajanee Igharo", url: siteUrl }],
  openGraph: { title, description, url, type: "website", siteName: "Ajanee Igharo", images: [siteUrl + "/og.png"] },
  twitter: { card: "summary_large_image", title, description, images: [siteUrl + "/og.png"] },
};
export default function InsightsPage() {
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "CollectionPage", "@id": url + "#webpage", url, name: "Research & Insights", description, isPartOf: { "@id": siteUrl + "/#website" }, creator: { "@id": siteUrl + "/#person" }, mainEntity: { "@id": url + "#articles" } },
    { "@type": "ItemList", "@id": url + "#articles", itemListElement: [{ "@type": "ListItem", position: 1, name: article.title, url: articleUrl }] },
  ] };
  return <>
    <SiteNav label="Research and insights navigation" current="insights" />
    <main className="insights-page" id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="insights-index-head">
        <h1>Research &amp; <em>Insights.</em></h1>
        <p>Independent perspectives on applied AI engineering, evaluation, reliability and accountability.</p><a className="record-index-link" href="/publications">Publications, Speaking &amp; Press</a>
      </header>
      <section className="insights-list" aria-label="Published articles">
        <article className="insights-entry">
          <div className="insights-entry-meta"><time dateTime={article.datePublished}>December 17, 2026</time><span>Applied AI Engineering</span></div>
          <div><h2><a href={articlePath}>{article.title}</a></h2><p>{article.introduction[0]}</p><a className="insights-read" href={articlePath}>Read article <ArrowUpRight /></a></div>
        </article>
      </section>
    </main>
    <footer className="site-footer"><p>Ajanee Igharo · Applied AI Engineer</p><p>Boston, Massachusetts</p><p><a href="#main-content">Back to top ↑</a></p></footer>
  </>;
}
