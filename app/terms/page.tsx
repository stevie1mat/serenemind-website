import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms for using SereneMind CBT: educational self-help tools, local progress storage, encrypted backup responsibilities, and safety limits.",
  alternates: { canonical: "/terms" },
  twitter: { card: "summary", title: "Terms of Use | SereneMind CBT", description: "Terms for SereneMind CBT educational self-help, local progress storage and user-managed backups." },
  openGraph: {
    title: "Terms of Use | SereneMind CBT",
    description:
      "Terms for using SereneMind CBT educational self-help tools and local progress storage.",
    url: "/terms",
    type: "article",
  },
};

export default function TermsPage() {
  return (
    <div className="page-shell" data-scene="pond">
      <Header />
      <main id="main-content">
        <section className="page-hero">
          <div className="container-page content-narrow">
            <p className="eyebrow">Plain terms</p>
            <h1>Terms of Use</h1>
            <p>
              These terms explain what SereneMind CBT offers, what it does not offer, and your
              responsibilities for local progress and backups.
            </p>
            <p className="muted small" style={{ marginTop: 10 }}>
              Last updated: December 17, 2026
            </p>
          </div>
        </section>
        <article className="content-page">
          <div className="container-page content-narrow">
            <h2>1. Acceptance</h2>
            <p>
              By using the SereneMind CBT website or webapp, you agree to these terms. If you do not agree,
              please stop using the site.
            </p>

            <h2>2. Educational self-help, not medical care</h2>
            <p>
              SereneMind CBT provides educational, CBT-informed self-help exercises. It is not a medical
              service, does not diagnose mental or physical health conditions, and does not provide
              clinician-delivered therapy, medication advice or emergency care. We do not promise that
              symptoms will improve or that any exercise will work for you.
            </p>
            <p>
              If you are in immediate danger, may harm yourself or someone else, or need urgent medical help,
              contact local emergency services or a crisis line now. For persistent or severe symptoms, speak
              with a qualified health professional.
            </p>

            <h2>3. Local progress and backups</h2>
            <p>
              Personal tool entries are stored in your browser on your device. You are responsible for keeping
              copies if you want them. Clearing site data or storage, losing your device, or using private
              browsing can cause data loss. We cannot recover local entries.
            </p>
            <p>
              Encrypted backups are created and restored in your browser with a password you choose. We never
              receive your password, key or backup contents, and we cannot recover a forgotten password. A
              backup contains progress only up to the time it was created. A browser download does not prove
              the file was saved or kept.
            </p>

            <h2>4. No account needed for personal tools</h2>
            <p>
              Personal tools do not require an account. If a community module is enabled in the future, it will
              be separate from personal progress and will have its own participation rules and moderation.
              Personal entries will never be included in a community post automatically.
            </p>

            <h2>5. Optional AI companion</h2>
            <p>
              Renne is optional. It sends only the conversation text you choose to send, after you confirm what
              is sent and to whom. It does not read your saved progress. AI replies may be inaccurate or
              unhelpful and are not professional advice. Do not rely on Renne for emergencies.
            </p>

            <h2>6. Acceptable use</h2>
            <p>
              Use the site lawfully and do not attempt to disrupt it, access other people&apos;s data, or misuse
              any future community or AI feature. Do not use the tools as a substitute for emergency or
              professional care.
            </p>

            <h2>7. Changes and contact</h2>
            <p>
              We may update these terms as the product changes. The date above shows the latest update.
              Questions can be sent to{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-link-inline">
                {siteConfig.email}
              </a>
              .
            </p>

            <div className="card" style={{ marginTop: 24 }}>
              <div className="button-row">
                <Link href="/privacy" className="btn btn-secondary">
                  Privacy policy
                </Link>
                <Link href="/app" className="btn btn-primary">
                  Open free CBT tools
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
