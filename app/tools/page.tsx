import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { freeTools } from "@/lib/tools";
import { allWorkspaceTools, CATEGORIES } from "@/lib/workspace";
import { siteConfig } from "@/lib/site";

const toolsHubKeywords = Array.from(
  new Set([
    ...freeTools.flatMap((tool) => tool.keywords),
    "free online CBT tools",
    "CBT exercises without signup",
    "private CBT check-in",
  ])
).slice(0, 80);

export const metadata: Metadata = {
  title: "Free CBT Tools for Women — Mood, PMS & Anxiety",
  description:
    "Try free CBT-informed self-help checks for anxiety, confidence, work stress, boundaries and women's wellbeing. Nothing you type is uploaded; open the webapp to save progress on your device.",
  keywords: toolsHubKeywords,
  alternates: {
    canonical: "/tools",
  },
  openGraph: {
    title: "Free Online CBT Self-Help Tools | SereneMind CBT",
    description:
      "Quick CBT-informed self-help checks for everyday stress, confidence and women's wellbeing. No account needed.",
    url: "/tools",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Online CBT Self-Help Tools | SereneMind CBT",
    description:
      "Quick CBT-informed self-help checks. No account needed; open the webapp to save progress on your device.",
  },
};

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "SereneMind CBT Free Self-Help Tools",
  itemListElement: freeTools.map((tool, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: tool.title,
    url: `${siteConfig.url}/tools/${tool.slug}`,
  })),
};

export default function ToolsHubPage() {
  return (
    <div className="page-shell" data-scene="garden">
      <Header />
      <main id="main-content">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema).replace(/</g, "\\u003c") }}
        />
        <section className="page-hero">
          <div className="container-page">
            <p className="eyebrow">Quick self-help checks</p>
            <h1>Free CBT tools for women</h1>
            <p>
              Simple checks for anxiety, confidence and women&apos;s wellbeing. Try one here, or open the
              toolkit to save your progress privately.
            </p>
            <div className="button-row">
              <Link href="/app" className="btn btn-primary">
                Open free CBT tools
              </Link>
              <Link href="/cbt" className="btn btn-secondary">
                Learn about CBT
              </Link>
            </div>
          </div>
        </section>
        <section className="content-page">
          <div className="container-page">
            <details className="card tool-directory">
              <summary>Personal tools that save on your device</summary>
              {CATEGORIES.map(category => <section key={category}><h2>{category}</h2><ul className="directory-links">{allWorkspaceTools.filter(tool => tool.indexable && tool.category === category).map(tool => <li key={tool.slug}><Link href={`/app/${tool.slug}`}>{tool.title}</Link></li>)}</ul></section>)}
            </details>
            <div className="tool-grid">
              {freeTools.map((tool) => (
                <article key={tool.slug} className="card tool-card">
                  <h2 style={{ margin: 0, fontSize: 22 }}>
                    <Link href={`/tools/${tool.slug}`}>{tool.shortTitle}</Link>
                  </h2>
                  <p className="muted small">{tool.description}</p>
                  <Link href={`/tools/${tool.slug}`} className="text-link-inline">
                    Try this check →
                  </Link>
                </article>
              ))}
            </div>
            <section className="card" style={{ marginTop: 24 }}>
              <h2 className="card-title">How these checks fit with the webapp</h2>
              <p className="muted">
                These quick checks are educational self-help exercises based on CBT ideas: notice a pattern,
                look at the evidence and choose one practical step. They are not a diagnosis or a treatment
                plan. For deeper tools that save on your device, use the free webapp: mood and anxiety
                check-ins, guided thought records, coping cards, courage ladders, goals, breathing and
                women&apos;s wellness tools.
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
          </div>
        </section>
      </main>
      <Footer compact />
    </div>
  );
}
