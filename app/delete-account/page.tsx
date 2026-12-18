import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delete Local Data & Account Information",
  description:
    "How to delete local progress in the SereneMind CBT webapp, and account deletion information for the separate mobile app.",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  alternates: { canonical: "/delete-account" },
};

export default function DeleteAccountPage() {
  return (
    <div className="page-shell" data-scene="pond">
      <Header />
      <main id="main-content">
        <section className="page-hero">
          <div className="container-page content-narrow">
            <p className="eyebrow">Your data, your choice</p>
            <h1>Delete local data &amp; account information</h1>
            <p>
              The SereneMind CBT webapp does not have personal-progress accounts. Your entries live in this
              browser on your device.
            </p>
          </div>
        </section>
        <article className="content-page">
          <div className="container-page content-narrow">
            <h2>Delete local progress in the webapp</h2>
            <ol>
              <li>
                Open{" "}
                <Link href="/app/progress" className="text-link-inline">
                  My Progress
                </Link>
                .
              </li>
              <li>Delete individual entries, or scroll to &ldquo;Delete all local progress&rdquo;.</li>
              <li>Type DELETE and confirm. This removes all saved entries and the local backup reminder from this browser.</li>
            </ol>
            <p>
              You can also clear this site&apos;s data in your browser settings. Clearing browser history or
              cached images alone does not necessarily delete local progress. Encrypted backup files you saved
              on your computer or another drive are separate files and are not deleted by this action.
            </p>

            <h2>Community accounts</h2>
            <p>
              The Support Circle community is not enabled yet, so there are no web community accounts to
              delete. If community accounts are enabled in the future, deletion instructions will be added
              here before launch.
            </p>

            <h2>Mobile app accounts</h2>
            <p>
              The SereneMind mobile app is a separate product. If you have a mobile app account, you can delete
              it from the app&apos;s account settings (look for Delete Account), or email{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-link-inline">
                {siteConfig.email}
              </a>{" "}
              with the subject &ldquo;Account Deletion Request&rdquo;. Mobile app account deletion does not
              affect progress saved in this browser.
            </p>

            <div className="card" style={{ marginTop: 24 }}>
              <div className="button-row">
                <Link href="/app/progress" className="btn btn-primary">
                  Open My Progress
                </Link>
                <Link href="/privacy" className="btn btn-secondary">
                  Privacy policy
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
