import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { freeTools, getToolBySlug } from "@/lib/tools";
import { RelatedReading } from "@/components/RelatedReading";
import { publicPageMetadata } from "@/lib/seo";
import { toolSearchCopy } from "@/lib/content-links";
import {toolTopics} from "@/lib/tool-exercises";
import {libraryTopics} from "@/lib/library/scenarios";
import { siteConfig } from "@/lib/site";
import { GenericInsightTool } from "@/components/tools/GenericInsightTool";

type ToolPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return freeTools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const tool = getToolBySlug((await params).slug);
  if (!tool) {
    return {
      title: "Tool Not Found",
      robots: { index: false, follow: false },
    };
  }

  const copy=toolSearchCopy[tool.slug];
  return publicPageMetadata({title:copy?.title ?? tool.title,
    description:copy?.description ?? `${tool.description} Free reflection, no account needed. Answers are not saved or uploaded.`,
    keywords:tool.keywords,path:`/tools/${tool.slug}`});
}

export default async function ToolPage({ params }: ToolPageProps) {
  const tool = getToolBySlug((await params).slug);
  if (!tool) notFound();
  const topic=libraryTopics.find(item=>item.id===toolTopics[tool.slug]);
  const relatedTools = freeTools.filter((item) => item.slug !== tool.slug&&toolTopics[item.slug]===toolTopics[tool.slug]).slice(0, 3);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
      { "@type": "ListItem", position: 2, name: "Tools", item: `${siteConfig.url}/tools` },
      { "@type": "ListItem", position: 3, name: tool.shortTitle, item: `${siteConfig.url}/tools/${tool.slug}` },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tool.faq.map((item) => ({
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
        />
        <section className="page-hero">
          <div className="container-page content-narrow">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools">Tools</Link>
            </nav>
            <p className="eyebrow">Free CBT-informed self-help check</p>
            <h1>{tool.title}</h1>
            <p>{tool.description}</p>
            <p className="privacy-pill">Runs in this page · Nothing you type is uploaded</p>
          </div>
        </section>
        <section className="content-page">
          <div className="container-page content-narrow">
            <div className="card">
              {tool.intro.map((paragraph) => (
                <p key={paragraph} className="muted" style={{ marginBottom: 10 }}>
                  {paragraph}
                </p>
              ))}
            </div>

            {tool.slug === "period-pain-stress-check" && <div className="notice">
              <p>This is a stress reflection, not a “normal period pain” quiz. Seek prompt medical advice for severe or worsening pain, especially if usual pain relief has not helped. <a href="https://www.nhs.uk/symptoms/period-pain/">NHS guidance on period pain</a>.</p>
            </div>}
            <GenericInsightTool tool={tool} />
            <RelatedReading slug={tool.slug} />

            <section className="card" style={{ marginTop: 20 }}>
              <h2 className="card-title">Frequently asked questions</h2>
              <div className="faq-list">
                {tool.faq.map((item) => (
                  <details key={item.question}>
                    <summary>{item.question}</summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <section className="card">
              <h2 className="card-title">Keep exploring</h2>
              {topic&&<p><Link className="text-link-inline" href={`/topics/${topic.id}`}>{topic.title}: practical guides and worksheets →</Link></p>}
              <div className="chip-row">
                {relatedTools.map((item) => (
                  <Link key={item.slug} href={`/tools/${item.slug}`} className="tag">
                    {item.shortTitle}
                  </Link>
                ))}
              </div>
              <div className="button-row">
                <Link href="/tools" className="btn btn-secondary btn-small">
                  Browse all checks
                </Link>
                <Link href="/articles" className="btn btn-secondary btn-small">
                  Read CBT articles
                </Link>
                <Link href="/app" className="btn btn-primary btn-small">
                  Open free CBT tools
                </Link>
              </div>
            </section>

            <p className="muted small">
              This check is educational self-help and does not diagnose conditions or replace care from a
              qualified professional. If you are in immediate danger, contact local emergency services.
            </p>
          </div>
        </section>
      </main>
      <Footer compact />
    </div>
  );
}
