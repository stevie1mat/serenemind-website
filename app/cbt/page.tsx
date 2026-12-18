import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { guides } from "@/lib/guides";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Learn CBT — Free Self-Help Guides for Women",
  description:
    "Learn how CBT-informed self-help works: thought records, thinking traps, fear ladders, behavioural experiments, private mood tracking, CBT journaling and women's wellbeing.",
  alternates: { canonical: "/cbt" },
  openGraph: {
    title: "Learn CBT: Free Self-Help Guides and Exercises",
    description:
      "Practical, source-based guides to CBT-informed self-help, with free browser tools that save on your device.",
    url: "/cbt",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Learn CBT: Free Self-Help Guides and Exercises",
    description:
      "Practical, source-based guides to CBT-informed self-help, with free browser tools that save on your device.",
  },
};

export default function CbtHubPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Learn CBT: Free Self-Help Guides and Exercises",
    description:
      "Practical guides to CBT-informed self-help, with free browser tools that save on your device.",
    url: `${siteConfig.url}/cbt`,
    hasPart: guides.map((guide) => ({
      "@type": "Article",
      headline: guide.title,
      description: guide.description,
      url: `${siteConfig.url}/cbt/${guide.slug}`,
    })),
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "SereneMind CBT", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Learn CBT", item: `${siteConfig.url}/cbt` },
    ],
  };

  return (
    <div className="page-shell" data-scene="garden">
      <Header />
      <main id="main-content">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }}
        />
        <section className="page-hero">
          <div className="container-page">
            <p className="eyebrow">CBT-informed self-help</p>
            <h1>Learn CBT at your own pace</h1>
            <p>
              Understand a thought. Try a small step. Practical CBT-informed guides for women,
              with tools you can use at your own pace.
            </p>
            <div className="button-row">
              <Link href="/app" className="btn btn-primary">
                Open free CBT tools
              </Link>
              <Link href="/app/backup" className="btn btn-secondary">
                Encrypted backup &amp; restore
              </Link>
            </div>
          </div>
        </section>
        <section className="content-page">
          <div className="container-page">
            <div className="guide-grid">
              {guides.map((guide) => (
                <article key={guide.slug} className="card guide-card">
                  <p className="eyebrow">Guide</p>
                  <h2>
                    <Link href={`/cbt/${guide.slug}`}>{guide.title}</Link>
                  </h2>
                  <p className="muted">{guide.description}</p>
                  <Link href={`/cbt/${guide.slug}`} className="text-link-inline">
                    Read the guide →
                  </Link>
                </article>
              ))}
            </div>
            <section className="card" style={{ marginTop: 24 }}>
              <h2 className="card-title">A note on limits and safety</h2>
              <p className="muted">
                SereneMind CBT provides educational, CBT-informed self-help exercises. It does not diagnose
                conditions, provide clinician-delivered therapy or promise that symptoms will improve. If
                anxiety, low mood or other symptoms are severe or persistent, speak with a qualified health
                professional. If you are in immediate danger, contact local emergency services.
              </p>
              <ul className="source-list">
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
                    href="https://www.nice.org.uk/guidance/cg113"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    NICE CG113 — Generalised anxiety disorder and panic disorder in adults
                  </a>
                </li>
              </ul>
            </section>
          </div>
        </section>
      </main>
      <Footer compact />
    </div>
  );
}
