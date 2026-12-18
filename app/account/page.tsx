import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Your Account",
  description:
    "No account is needed for SereneMind CBT personal tools. Progress saves in this browser on your device.",
  robots: {
    index: false,
    follow: true,
    googleBot: { index: false, follow: true },
  },
  alternates: { canonical: "/account" },
};

export default function AccountPage() {
  return (
    <div className="page-shell" data-scene="pond">
      <Header />
      <main id="main-content">
        <section className="page-hero">
          <div className="container-page content-narrow">
            <p className="eyebrow">No account needed</p>
            <h1>Your progress lives on your device</h1>
            <p>
              SereneMind CBT does not require an account for personal tools, saving progress, viewing history,
              or downloading and restoring encrypted backups.
            </p>
          </div>
        </section>
        <section className="content-page">
          <div className="container-page content-narrow">
            <div className="card">
              <h2 className="card-title">What this means</h2>
              <ul className="plain-list">
                <li>No personal-progress login or password to manage.</li>
                <li>Entries save automatically in this browser using IndexedDB.</li>
                <li>Personal entries are not uploaded to our servers.</li>
                <li>Download an encrypted backup whenever you want a copy you control.</li>
                <li>Delete individual entries or all local progress from My Progress.</li>
              </ul>
              <div className="button-row">
                <Link href="/app" className="btn btn-primary">
                  Open free CBT tools
                </Link>
                <Link href="/app/progress" className="btn btn-secondary">
                  My Progress
                </Link>
                <Link href="/app/backup" className="btn btn-secondary">
                  Backup &amp; restore
                </Link>
              </div>
            </div>
            <p className="muted small">
              The Support Circle community is not enabled yet. If community accounts are added later, they
              will be separate from personal progress and will be announced before launch.
            </p>
          </div>
        </section>
      </main>
      <Footer compact />
    </div>
  );
}
