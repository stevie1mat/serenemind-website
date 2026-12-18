import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { articles } from "@/lib/articles";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "CBT Articles for Women — Mood, PMS & Anxiety",
  description:
    "Practical CBT-informed articles on anxiety, thought spirals, breathing, sleep, confidence and women's wellbeing. Educational self-help, not a replacement for therapy.",
  keywords: [
    "CBT articles",
    "anxiety self-help articles",
    "CBT for anxiety",
    "cognitive behavioural therapy articles",
    "women's wellbeing articles",
  ],
  alternates: {
    canonical: "/articles",
  },
  openGraph: {
    title: "CBT Self-Help Articles | SereneMind CBT",
    description:
      "Practical CBT-informed guides on anxiety, thinking patterns, breathing, sleep and everyday wellbeing.",
    url: "/articles",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "CBT Self-Help Articles | SereneMind CBT",
    description:
      "Practical CBT-informed guides on anxiety, thinking patterns, breathing, sleep and everyday wellbeing.",
    images: ["/twitter-image"],
  },
};

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "SereneMind CBT Self-Help Articles",
  itemListElement: articles.map((article, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: `${siteConfig.url}/articles/${article.slug}`,
    name: article.title,
  })),
};

export default function ArticlesPage() {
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
            <p className="eyebrow">CBT-informed reading</p>
            <h1>CBT articles for women</h1>
            <p>
              Practical guides on anxiety, thinking patterns, breathing, sleep, confidence and women&apos;s
              wellbeing. These articles are educational self-help and do not replace care from a qualified
              professional.
            </p>
            <div className="button-row"><Link href="/period-health" className="btn btn-secondary">Period health & myths</Link>
              <Link href="/app" className="btn btn-primary">
                Open free CBT tools
              </Link>
              <Link href="/cbt" className="btn btn-secondary">
                Read in-depth CBT guides
              </Link>
            </div>
          </div>
        </section>
        <section className="content-page">
          <div className="container-page">
            <div className="card" style={{marginBottom:24}}><h2>Find support for an everyday situation</h2><p>Explore practical guides and private worksheets across work, relationships, mental load and life changes.</p><Link className="btn btn-primary" href="/content-library">Browse articles and worksheets</Link></div>
            <div className="guide-grid">
              {articles.map((article) => (
                <article key={article.slug} className="card guide-card" style={{ padding: 0, overflow: "hidden" }}>
                  <Link href={`/articles/${article.slug}`} className="block">
                    <Image
                      src={article.imageSrc}
                      alt={article.imageAlt}
                      width={1200}
                      height={630}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="aspect-[16/9] h-auto w-full object-cover"
                    />
                  </Link>
                  <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
                    <p className="eyebrow" style={{ margin: 0 }}>
                      {article.readTime}
                    </p>
                    <h2>
                      <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                    </h2>
                    <p className="muted small">{article.excerpt}</p>
                    <Link href={`/articles/${article.slug}`} className="text-link-inline">
                      Read article →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer compact />
    </div>
  );
}
