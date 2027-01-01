import type { Metadata } from "next";
import { SiteNav } from "../../site-nav";
import { article, articleUrl, siteUrl } from "../articles";
import "../insights.css";

const title = "Joy Buolamwini & Enterprise AI Evaluation | Ajanee Igharo";
export const metadata: Metadata = {
  title: { absolute: title }, description: article.description,
  alternates: { canonical: articleUrl },
  authors: [{ name: "Ajanee Igharo", url: siteUrl }],
  creator: "Ajanee Igharo", publisher: "Ajanee Igharo",
  openGraph: { type: "article", title: article.title, description: article.description, url: articleUrl, siteName: "Ajanee Igharo", authors: [siteUrl], publishedTime: article.datePublished, images: [siteUrl + "/og.png"] },
  twitter: { card: "summary_large_image", title: article.title, description: article.description, images: [siteUrl + "/og.png"] },
};

export default function ResearchArticle() {
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "Article", "@id": articleUrl + "#article", headline: article.title, description: article.description, url: articleUrl, mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
      author: { "@type": "Person", "@id": siteUrl + "/#person", name: "Ajanee Igharo", url: siteUrl }, publisher: { "@id": siteUrl + "/#person" }, datePublished: article.datePublished, inLanguage: "en-US", articleSection: "Research & Insights",
      image: siteUrl + "/og.png", citation: article.references.map(ref => ref.url), isPartOf: { "@id": siteUrl + "/insights#webpage" } },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Research & Insights", item: siteUrl + "/insights" },
      { "@type": "ListItem", position: 3, name: article.title, item: articleUrl },
    ] },
  ] };
  return <>
    <SiteNav label="Article navigation" current="insights" />
    <main id="main-content" className="insights-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <article className="insights-article">
        <a className="insights-back" href="/insights">← Research &amp; Insights</a>
        <header className="insights-article-head">
          <h1>{article.title}</h1>
          <p className="insights-byline">{article.byline}</p>
          <time dateTime={article.datePublished}>December 17, 2026</time>
        </header>
        <div className="insights-prose">
          <p>{article.introduction[0]}</p>
          <p>In their 2018 study, <em>Gender Shades</em>, Joy Buolamwini and Timnit Gebru evaluated commercial gender-classification systems and identified substantial performance disparities across demographic groups. The research demonstrated why aggregate accuracy alone can provide an incomplete picture of system reliability.</p>
          <p>{article.introduction[2]}</p>
          {article.sections.map(section => <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            {section.bullets.length > 0 && <ul>{section.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>}
          </section>)}
          <section className="insights-references" aria-labelledby="references">
            <h2 id="references">References</h2>
            <ul>
              <li>Joy Buolamwini and Timnit Gebru, <em>Gender Shades: Intersectional Accuracy Disparities in Commercial Gender Classification</em> (2018): <a href={article.references[0].url}>{article.references[0].url}</a></li>
              <li>Agentic Analytics Lab: <a href={article.references[1].url}>{article.references[1].url}</a></li>
            </ul>
          </section>
        </div>
      </article>
      <nav className="insights-article" aria-label="More from Ajanee Igharo"><a className="record-index-link" href="/publications">Publications, Speaking &amp; Press</a></nav>
    </main>
    <footer className="site-footer"><p>Ajanee Igharo · Applied AI Engineer</p><p>Boston, Massachusetts</p><p><a href="#main-content">Back to top ↑</a></p></footer>
  </>;
}
