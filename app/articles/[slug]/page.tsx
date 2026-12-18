import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { articles, getArticleBySlug } from "@/lib/articles";
import { publicPageMetadata } from "@/lib/seo";
import {scenarios,findScenario} from "@/lib/library/scenarios";
import {ScenarioContent,contentDate} from "@/components/library/PublishedContent";
import {getEditorial} from "@/lib/library/editorial";
import {getActionPlan} from "@/lib/library/action-plans";
import { siteConfig } from "@/lib/site";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return [...articles.map((article) => ({ slug: article.slug })),...scenarios.map(item=>({slug:item.id}))];
}

function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }
  return `${siteConfig.url}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const slug=(await params).slug;
  const scenario=findScenario(slug);
  const article = getArticleBySlug(slug);
  if(scenario)return publicPageMetadata({title:getActionPlan(scenario.id).title,description:getEditorial(scenario.id).insight,path:`/articles/${scenario.id}`,type:"article",publishedTime:contentDate,modifiedTime:contentDate});
  if (!article) {
    return {
      title: "Article Not Found",
      robots: { index: false, follow: false },
    };
  }

  return publicPageMetadata({
    title: article.seoTitle ?? article.title, description: article.description,
    keywords: article.keywords, path: `/articles/${article.slug}`,
    image: article.imageSrc.replace(/\.svg$/, ".png"), type: "article", publishedTime: article.publishedAt, modifiedTime: article.updatedAt,
  });
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const slug=(await params).slug;
  const scenario=findScenario(slug);
  const article = getArticleBySlug(slug);
  if(scenario)return <ScenarioContent scenario={scenario}/>;
  if (!article) notFound();

  const related = article.relatedArticles
    ? article.relatedArticles.map(slug => getArticleBySlug(slug)).filter((item): item is NonNullable<typeof item> => Boolean(item))
    : articles.filter(item => item.slug !== article.slug).slice(0, 3);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
      { "@type": "ListItem", position: 2, name: "Articles", item: `${siteConfig.url}/articles` },
      { "@type": "ListItem", position: 3, name: article.title, item: `${siteConfig.url}/articles/${article.slug}` },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    mainEntityOfPage: `${siteConfig.url}/articles/${article.slug}`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: { "@type": "Organization", name: siteConfig.name, url: `${siteConfig.url}/about` },
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    image: toAbsoluteUrl(article.imageSrc.replace(/\.svg$/, ".png")),
    keywords: article.keywords.join(", "),
    inLanguage: "en",
    isPartOf: { "@id": `${siteConfig.url}/#website` },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <div className="page-shell" data-scene="garden">
      <Header />
      <main id="main-content">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
        />
        <article>
          <section className="page-hero">
            <div className="container-page content-narrow">
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <Link href="/articles">Articles</Link>
              </nav>
              <p className="eyebrow">{article.readTime}</p>
            <p className="small"><Link href="/about">By SereneMind CBT · Editorial approach</Link></p>
              <h1>{article.title}</h1>
              <p>{article.description}</p>
              <p className="muted small" style={{ marginTop: 10 }}>
                Published{" "}
                {new Date(article.publishedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}{" "}
                · Updated{" "}
                {new Date(article.updatedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </section>
          <div className="content-page">
            <div className="container-page content-narrow">
              <figure style={{ margin: "0 0 24px" }}>
                <Image
                  src={article.imageSrc}
                  alt={article.imageAlt}
                  width={1200}
                  height={630}
                  sizes="(max-width: 1024px) 100vw, 820px"
                  className="aspect-[16/9] h-auto w-full rounded-2xl object-cover"
                  priority
                />
                <figcaption className="muted small" style={{ marginTop: 6 }}>
                  {article.imageSrc.startsWith("http") ? "Photo: " : "Artwork: "}
                  <a
                    href={article.imageCreditUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link-inline"
                  >
                    {article.imageCreditName}{article.imageSrc.startsWith("http") ? " / Pexels" : " · Illustration"}
                  </a>
                </figcaption>
              </figure>

              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul>
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {article.relatedTools && <section className="card">
                <h2>Try this in your own time</h2>
                <div className="button-row">{article.relatedTools.map(tool => <Link href={tool.href} key={tool.href} className="btn btn-secondary">{tool.label}</Link>)}</div>
              </section>}
              <section className="card" style={{ marginTop: 26 }}>
                <h2 className="card-title">Frequently asked questions</h2>
                <div className="faq-list">
                  {article.faq.map((item) => (
                    <details key={item.question}>
                      <summary>{item.question}</summary>
                      <p>{item.answer}</p>
                    </details>
                  ))}
                </div>
              </section>

              <section className="card">
                <h2 className="card-title">Next steps</h2>
                <p className="muted">
                  For urgent or severe symptoms, contact local emergency services or a qualified health
                  professional. For everyday self-help, open a free tool in your browser. No account is
                  needed, and personal progress saves on your device.
                </p>
                <div className="button-row">
                  <Link href="/app" className="btn btn-primary">
                    Open free CBT tools
                  </Link>
                  <Link href="/app/backup" className="btn btn-secondary">
                    Encrypted backup &amp; restore
                  </Link>
                </div>
              </section>

              <section>
                <h2>Reliable sources for further reading</h2>
                <ul className="source-list">
                  {article.sources?.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a></li>)}
                  <li>
                    <a
                      href="https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      NHS Every Mind Matters — self-help CBT techniques
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.nhs.uk/mental-health/talking-therapies-medicine-treatments/talking-therapies-and-counselling/cognitive-behavioural-therapy-cbt/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      NHS — Cognitive behavioural therapy (CBT)
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.nice.org.uk/guidance/cg113"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      NICE CG113 — Generalised anxiety disorder and panic disorder in adults
                    </a>
                  </li>
                </ul>
                <p className="muted small" style={{ marginTop: 12 }}>
                  This article is educational self-help and does not diagnose conditions or replace care from
                  a qualified professional.
                </p>
              </section>
            </div>
          </div>
        </article>

        <section className="container-page" style={{ paddingBottom: 40 }}>
          <h2 className="section-title" style={{ marginBottom: 16 }}>
            Related articles
          </h2>
          <div className="guide-grid">
            {related.map((item) => (
              <article key={item.slug} className="card guide-card">
                <h3>
                  <Link href={`/articles/${item.slug}`}>{item.title}</Link>
                </h3>
                <p className="muted small">{item.excerpt}</p>
                <Link href={`/articles/${item.slug}`} className="text-link-inline">
                  Read more →
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer compact />
    </div>
  );
}
