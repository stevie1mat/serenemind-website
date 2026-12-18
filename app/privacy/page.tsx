import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How SereneMind CBT handles personal progress: saved locally in your browser, no personal-progress account, encrypted backups created and restored locally, and clear limits.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy | SereneMind CBT",
    description:
      "Personal progress stays in your browser. Encrypted backups are created and restored locally. We cannot recover local data or forgotten backup passwords.",
    url: "/privacy",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "Privacy Policy | SereneMind CBT",
    description:
      "Personal progress stays in your browser. Encrypted backups are created and restored locally.",
  },
};

export default function PrivacyPage() {
  return (
    <div className="page-shell" data-scene="pond">
      <Header />
      <main id="main-content">
        <section className="page-hero">
          <div className="container-page content-narrow">
            <p className="eyebrow">Privacy in plain words</p>
            <h1>Privacy Policy</h1>
            <p>
              Your mind. Your progress. Your device. This policy explains where personal progress lives, what
              leaves your browser, and what we cannot do.
            </p>
            <p className="muted small" style={{ marginTop: 10 }}>
              Last updated: December 17, 2026
            </p>
          </div>
        </section>
        <article className="content-page">
          <div className="container-page content-narrow">
            <h2>1. Personal progress stays in this browser</h2>
            <p>
              SereneMind CBT&apos;s personal tools save your entries in this browser using IndexedDB on your
              device. This includes mood and anxiety check-ins, thought journals, coping cards, belief
              experiments, courage ladders, comfort-zone challenges, goals, daily rituals, anchor plans,
              anxiety practice plans, cycle reflections, life-stage check-ins, perimenopause and postpartum
              snapshots, boundary scripts, appointment notes, breathing and grounding session logs, thinking
              trap practice, private life-stage reflections and lesson read marks.
            </p>
            <p>
              We do not upload these personal tool entries to our servers. You do not need an account to use
              personal tools, save progress, view history, export a plain CSV, or download and restore an
              encrypted backup.
            </p>
            <p>
              Progress is specific to this browser and device. Clearing site data or storage, losing the
              device, or using private browsing can cause data loss. Clearing browser history or cached images
              alone does not necessarily delete this progress. We cannot recover local entries for you.
            </p>

            <h2>2. Encrypted backups are created and restored locally</h2>
            <p>
              When you download an encrypted backup, your browser derives a key from your password using
              PBKDF2-HMAC-SHA-256 with a random salt and encrypts your progress with AES-256-GCM using a fresh
              random IV. The encrypted file is saved by your browser to your device. We never receive your
              backup password, encryption key, backup contents or decrypted progress.
            </p>
            <p>
              We cannot recover a forgotten backup password. A backup contains progress only up to the time it
              was created. A browser download only means the download started; we cannot confirm that the file
              was saved or kept. Keep the file on your computer, a USB drive or personal cloud storage you
              control.
            </p>
            <p>
              Restore happens entirely in your browser. The file is validated before stored data changes. A
              wrong password or damaged file leaves existing progress unchanged.
            </p>

            <h2>3. Hosting requests and technical data</h2>
            <p>
              We do not claim that nothing ever leaves your device. Like most websites, loading pages and
              static files sends a request to our hosting provider (Cloudflare), which may process standard
              technical request data such as IP address, browser user agent, requested URL, time and security
              signals to deliver the site and protect it from abuse. This is separate from your personal tool
              entries, which are not included in those requests.
            </p>
            <p>
              We do not use advertising trackers, session replay, or analytics that capture personal tool
              content. Personal tools do not require cookies or an account.
            </p>

            <h2>4. Optional AI companion (Renne)</h2>
            <p>
              Renne is optional and off unless you choose to send a message. Before sending, the page explains
              what is sent and to whom. When you consent and send a message, the text of that conversation (up
              to the last 8 messages) is sent to our server, which forwards it to the AI provider configured on
              the server. API keys stay on the server.
            </p>
            <p>
              Your saved journals, check-ins, goals, fear ladders, coping cards, cycle notes and other local
              progress are never attached automatically and are not read by the Renne page. The conversation
              stays in the page and is not saved by the webapp. If AI is unavailable, all personal tools still
              work.
            </p>

            <h2>5. Support Circle community (not enabled yet)</h2>
            <p>
              The Support Circle is a separate community module and is not enabled for public participation.
              Community architecture is still undecided, including whether sign-in will be required. If it is
              enabled later, community posts would be intentionally shared data, separate from personal
              progress, with participation rules and moderation controls. Personal journals and other local
              entries would never be included in a post automatically. This policy will be updated before any
              community launch.
            </p>

            <h2>6. Mobile app</h2>
            <p>
              The SereneMind mobile app is a separate product with its own account and data flows. This policy
              covers the website and browser webapp. Check the mobile app&apos;s settings and policy for
              information about app accounts and data.
            </p>

            <h2>7. Your choices and control</h2>
            <ul>
              <li>Delete individual entries in the tool or in My Progress.</li>
              <li>Delete all local progress from My Progress (requires typing DELETE to confirm).</li>
              <li>Download a plain CSV export (not encrypted) or an encrypted backup you control.</li>
              <li>Clear this site&apos;s data in your browser settings, which removes local progress.</li>
              <li>Use the tools without AI and without any account.</li>
            </ul>
            <p>
              We do not sell personal information. Questions about privacy can be sent to{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-link-inline">
                {siteConfig.email}
              </a>
              .
            </p>

            <h2>8. Security and limits</h2>
            <p>
              Local storage depends on your browser and device security. Anyone with access to your unlocked
              device or browser profile may be able to open local progress. Use device security and keep
              encrypted backups in a safe place. No security measure is perfect, and no method of transmission
              over the internet can be guaranteed to be completely secure.
            </p>

            <div className="card" style={{ marginTop: 24 }}>
              <h2 className="card-title">Quick links</h2>
              <div className="button-row">
                <Link href="/app/backup" className="btn btn-primary">
                  Encrypted backup &amp; restore
                </Link>
                <Link href="/app/progress" className="btn btn-secondary">
                  My progress &amp; deletion
                </Link>
                <Link href="/terms" className="btn btn-secondary">
                  Terms of use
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
