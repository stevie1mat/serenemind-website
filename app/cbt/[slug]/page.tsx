import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { guides, getGuideBySlug } from "@/lib/guides";
import { publicPageMetadata, guideSearchTitles } from "@/lib/seo";
import { findTool } from "@/lib/workspace";
import { siteConfig } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const guide = getGuideBySlug((await params).slug);
  if (!guide) {
    return { title: "Guide not found", robots: { index: false, follow: false } };
  }
  return publicPageMetadata({
    title: guideSearchTitles[guide.slug] ?? guide.title,
    description: guide.description, keywords: guide.keywords,
    path: `/cbt/${guide.slug}`, type: "article",
    publishedTime: guide.publishedAt, modifiedTime: guide.updatedAt,
    image: "/images/faq-garden.webp",
  });
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const guide = getGuideBySlug((await params).slug);
  if (!guide) notFound();
  const relatedGuides = guide.relatedGuides
    .map((slug) => getGuideBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    mainEntityOfPage: `${siteConfig.url}/cbt/${guide.slug}`,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    author: { "@type": "Organization", name: siteConfig.name, url: `${siteConfig.url}/about` },
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    keywords: guide.keywords.join(", "),
    image: `${siteConfig.url}/images/faq-garden.webp`,
    inLanguage: "en",
    isPartOf: { "@id": `${siteConfig.url}/#website` },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "SereneMind CBT", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Learn CBT", item: `${siteConfig.url}/cbt` },
      { "@type": "ListItem", position: 3, name: guide.title, item: `${siteConfig.url}/cbt/${guide.slug}` },
    ],
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faq.map((item) => ({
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
        />
        <section className="page-hero">
          <div className="container-page content-narrow">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/cbt">Learn CBT</Link>
            </nav>
            <p className="eyebrow">CBT-informed self-help guide</p>
            <p className="small"><Link href="/about">By SereneMind CBT · Editorial approach</Link></p>
            <h1>{guide.title}</h1>
            <p>{guide.description}</p>
            <p className="muted small" style={{ marginTop: 10 }}>
              Published{" "}
              {new Date(guide.publishedAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}{" "}
              · Updated{" "}
              {new Date(guide.updatedAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </section>
        <article className="content-page">
          <div className="container-page content-narrow">
            {guide.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {guide.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <section className="card" style={{ marginTop: 28 }}>
              <h2 className="card-title">Try a related tool</h2>
              <p className="muted">
                Free in your browser. No account needed. Personal entries save on your device.
              </p>
              <div className="button-row">
                {guide.relatedTools.map((slug) => {
                  const tool = findTool(slug);
                  if (!tool) return null;
                  return (
                    <Link key={slug} href={`/app/${slug}`} className="btn btn-secondary btn-small">
                      {tool.title} →
                    </Link>
                  );
                })}
              </div>
            </section>

            <section>
              <h2>Frequently asked questions</h2>
              <div className="faq-list">
                {guide.faq.map((item) => (
                  <details key={item.question}>
                    <summary>{item.question}</summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <section>
              <h2>Sources and further reading</h2>
              <ul className="source-list">
                {guide.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noopener noreferrer">
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="muted small" style={{ marginTop: 14 }}>
                This guide is educational and does not diagnose conditions or replace care from a qualified
                professional. If you are in immediate danger, contact local emergency services.
              </p>
            </section>

            {relatedGuides.length > 0 && (
              <section>
                <h2>Related guides</h2>
                <div className="guide-grid">
                  {relatedGuides.map((item) => (
                    <article key={item.slug} className="card guide-card">
                      <h3>
                        <Link href={`/cbt/${item.slug}`}>{item.title}</Link>
                      </h3>
                      <p className="muted small">{item.description}</p>
                      <Link href={`/cbt/${item.slug}`} className="text-link-inline">
                        Read the guide →
                      </Link>
                    </article>
                  ))}
                </div>
              </section>
            )}

            <div className="cta-band" style={{ marginTop: 34 }}>
              <h2>Open a free tool now</h2>
              <p>Your mind. Your progress. Your device.</p>
              <div className="button-row">
                <Link href="/app" className="btn btn-primary">
                  Open free CBT tools
                </Link>
                <Link href="/app/backup" className="btn btn-secondary">
                  Encrypted backup &amp; restore
                </Link>
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer compact />
    </div>
  );
}
