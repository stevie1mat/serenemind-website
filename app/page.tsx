import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Lock, KeyRound, Leaf } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {ShareSite} from "@/components/landing/ShareSite";
import { BreathingMoment } from "@/components/landing/BreathingMoment";
import { WebappPreview } from "@/components/landing/WebappPreview";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: siteConfig.defaultTitle,
  },
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: siteConfig.defaultTitle,
    description: siteConfig.supportingMessage,
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.defaultTitle,
    description: siteConfig.supportingMessage,
  },
};

const homeFaq = [
  { question: "Do I need an account?", answer: "No. Use the tools without signing in. Entries you save stay in this browser on your device." },
  { question: "What if I clear my browser data?", answer: "Clearing site data or losing your device can erase your entries. Keep an encrypted backup somewhere safe. You’ll need its password to restore it." },
  { question: "Is this a replacement for therapy?", answer: "No. These are educational self-help exercises, not diagnosis or treatment. A qualified professional can help you find the right support." },
];

export default function HomePage() {
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: siteConfig.name,
    url: `${siteConfig.url}/app`,
    description: siteConfig.supportingMessage,
    applicationCategory: "HealthApplication",
    audience: { "@type": "PeopleAudience", suggestedGender: "female" },
    operatingSystem: "Any device with a modern web browser",
    browserRequirements: "Requires JavaScript and browser storage for saving progress",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    featureList: [
      "Mood and anxiety check-ins",
      "Guided CBT thought journal",
      "Coping cards",
      "Belief experiments",
      "Courage ladders",
      "Comfort-zone challenges",
      "Goals and daily rituals",
      "Guided breathing",
      "Quick relief and grounding",
      "Personal anchor plan",
      "Anxiety practice plans",
      "Learn library",
      "Women's wellness tools",
      "Encrypted backup and restore in the browser",
    ],
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <Header />
      <main id="main-content">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema).replace(/</g, "\\u003c") }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
        />

        <section className="landing-hero scenic-hero" aria-labelledby="hero-heading">
          <div className="hero-scenery" aria-hidden="true">
            <svg viewBox="0 0 1392 752" preserveAspectRatio="xMidYMax slice" className="scenery-scene">
              <defs>
                <clipPath id="cloud-left"><rect x="60" y="45" width="440" height="190" rx="55" /></clipPath>
                <clipPath id="cloud-right"><rect x="870" y="45" width="455" height="190" rx="55" /></clipPath>
                <clipPath id="plants-left"><path d="M0 475 L95 475 L160 570 L350 752 H0Z" /></clipPath>
                <clipPath id="plants-right"><path d="M1392 520 L1300 520 L1250 600 L1110 752 H1392Z" /></clipPath>
                <mask id="still-landscape">
                  <rect width="1392" height="752" fill="white" />
                  <rect x="55" y="40" width="450" height="200" fill="black" />
                  <rect x="865" y="40" width="465" height="200" fill="black" />
                </mask>
              </defs>
              <rect width="1392" height="752" fill="#f9f4ee" />
              <image href="/images/hero-landscape.webp" width="1392" height="752" mask="url(#still-landscape)" />
              <g className="wind-cloud wind-cloud-left"><image href="/images/hero-landscape.webp" width="1392" height="752" clipPath="url(#cloud-left)" /></g>
              <g className="wind-cloud wind-cloud-right"><image href="/images/hero-landscape.webp" width="1392" height="752" clipPath="url(#cloud-right)" /></g>
              <g className="wind-plant wind-plant-left"><image href="/images/hero-landscape.webp" width="1392" height="752" clipPath="url(#plants-left)" /></g>
              <g className="wind-plant wind-plant-right"><image href="/images/hero-landscape.webp" width="1392" height="752" clipPath="url(#plants-right)" /></g>
            </svg>
          </div>
          <div className="hero-birds" aria-hidden="true">
            {[0, 1, 2].map((bird) => (
              <div key={bird} className={`hero-bird hero-bird-${bird}`}>
                <svg viewBox="0 0 48 24" fill="none">
                  <path className="bird-wing bird-wing-left" d="M24 17Q14 2 3 9" />
                  <path className="bird-wing bird-wing-right" d="M24 17Q34 2 45 9" />
                </svg>
              </div>
            ))}
          </div>
          <div className="container-page scenic-layout">
            <div className="scenic-copy">
              <p className="eyebrow">CBT designed for women</p>
              <h1 className="hero-title" id="hero-heading">A calmer mind,<br /><span>one small step.</span></h1>
              <p className="hero-lead">Free CBT tools for women navigating anxiety, overthinking and period-related overwhelm. Check in, track your mood and take one small step.</p>
              <div className="button-row hero-actions">
                <Link href="/app" className="btn btn-primary">Find your starting point <ArrowUpRight size={17} aria-hidden="true" /></Link>
              </div>

            </div>
            <div className="hero-tool-panel">
              <h2>Take a quiet moment.</h2>
              <BreathingMoment />
              <Link href="/app" className="hero-all-tools">Explore all tools <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </section>

        <section className="landing-section landing-section-tint preview-section" id="try">
          <div className="container-page preview-center">
            <div className="section-head">
              <div>
                                <h2 className="section-title">A quiet check-in, right here.</h2>
                <p className="section-lead">
                  Check in with yourself, or settle into your surroundings.
                </p>
              </div>
            </div>
            <WebappPreview />
          </div>
        </section>

        <section className="quiet-section period-section" id="period-health" aria-labelledby="period-heading">
          <div className="container-page quiet-split">
            <div className="quiet-copy">
              <p className="eyebrow">Your period. Your experience.</p>
              <h2 id="period-heading">Period health,<br /><span>without the guesswork.</span></h2>
              <p>Find clear, sourced information on period pain, heavy or irregular bleeding, PMS and PMDD. Common symptoms can still deserve care; you do not need a perfect diary or a high app score to ask for help.</p>
              <p>Our period guides separate health information from emotional support. A thought journal can help you put a worry into words, but it cannot diagnose a physical symptom or replace a healthcare conversation.</p>
              <Link href="/period-health" className="quiet-link">Explore period health and myths <ArrowUpRight size={17} aria-hidden="true" /></Link>
              <div className="period-reading" aria-label="Period-health reading">
                <Link href="/articles/period-pain-when-to-get-help">Period pain &amp; when to seek help <span aria-hidden="true">↗</span></Link>
                <Link href="/articles/period-changes-heavy-irregular-missed">Heavy, irregular or missed periods <span aria-hidden="true">↗</span></Link>
                <Link href="/articles/pms-pmdd-difference-and-support">PMS &amp; PMDD: differences and support <span aria-hidden="true">↗</span></Link>
                <Link href="/articles/period-myths-and-facts">Period myths &amp; the facts behind them <span aria-hidden="true">↗</span></Link>
              </div>
            </div>
            <div className="quiet-panel quiet-reflection">
              <Leaf className="quiet-feature-icon" size={28} aria-hidden="true" />
              <h3>Notice your own pattern.</h3>
              <p>Keep period dates, mood and everyday context together in a private cycle journal. Record what you actually feel rather than what a calendar predicts.</p>
              <p>For example, note when discomfort interrupted work, what support you needed and which question you want to bring to an appointment. Leave uncertain details blank; a record is a conversation aid, not proof of a cause.</p>
              <Link href="/app/cycle" className="quiet-action">Open your private cycle journal <span aria-hidden="true">→</span></Link>
              <p><Link href="/app/care-notes" className="quiet-link">Prepare notes for an appointment →</Link></p>
              <p className="quiet-note">For symptoms that are severe, worsening or disrupting your life, seek appropriate healthcare advice. Self-help should not delay care.</p>
            </div>
          </div>
        </section>

        <section className="quiet-section" id="progress">
          <div className="container-page quiet-split">
            <div className="quiet-copy">
              <p className="eyebrow">Your space. Your pace.</p>
              <h2>Your progress<br /><span>stays yours.</span></h2>
              <p>Your entries stay in this browser. No account, no uploading your personal notes.</p>
              <p>Personal progress tools save on this device. Standalone worksheets hold notes only in the open page unless you copy them. On a shared device, another person using the same unlocked browser may be able to see saved entries.</p>
              <Link href="/privacy" className="quiet-link">How we protect your privacy <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
            <div className="quiet-panel">
              <Lock className="quiet-feature-icon" size={28} aria-hidden="true" />
              <h3>A little peace of mind.</h3>
              <p>Keep a password-protected backup somewhere safe, so your progress can come with you.</p>
              <p>Download an encrypted copy when you want to keep your notes, store its password separately and use restore when moving to another browser. There is no account-based recovery if your device data is lost.</p>
              <Link href="/app/backup" className="quiet-action"><KeyRound size={18} aria-hidden="true" /> Backup &amp; restore <span aria-hidden="true">→</span></Link>
              <p className="quiet-note">Clearing site data or losing your device can erase entries. We can’t recover a forgotten backup password.</p>
            </div>
          </div>
        </section>

        <section className="quiet-section" id="about-cbt">
          <div className="container-page quiet-split quiet-split-reverse">
            <div className="quiet-copy">
              <p className="eyebrow">Support for women. Through every season.</p>
              <h2>One thought.<br /><span>A little more room.</span></h2>
              <p>Work towards a calmer mind with one small step you choose. Use a mood check-in to describe today, a thought journal to examine one worry, or care notes to prepare a question.</p>
              <p>CBT means cognitive behavioural therapy. These educational tools use ideas about the connections between thoughts, feelings and actions. The aim is a fairer perspective and a useful next step, rather than forcing yourself to feel positive.</p>
              <Link href="/app/journal" className="quiet-link">Work through a thought privately <ArrowUpRight size={17} aria-hidden="true" /></Link>
              <p><Link href="/content-library" className="quiet-link">Find a guide for your situation →</Link></p>
              <p className="quiet-note">For background, read the <a href="https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/">NHS guide to self-help CBT techniques</a>. This app is not endorsed by the NHS and is not clinician-delivered therapy.</p>
            </div>
            <div className="quiet-panel thought-example">
              <p className="eyebrow">A thought journal, in practice</p>
              <h3>A late message.<br />A rush to reply.</h3>
              <p>A work notification arrives and the thought follows: “If I do not answer tonight, I will seem unreliable.”</p>
              <p>First check the facts: does the message give a deadline, and are you actually expected to be available? Then choose a practical response, such as clarifying timing or replying in your next agreed work period.</p>
              <p>A balanced response can acknowledge a real problem. You do not need to keep writing until you feel calm. If you are repeating the same thought without new information, pause and choose practical support instead.</p>
              <Link href="/articles/work-boundaries-an-after-hours-message" className="quiet-action">Read the worked example <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </section>

        <section className="quiet-section" id="faq">
          <div className="container-page quiet-split">
            <div className="quiet-copy">
              <p className="eyebrow">A few helpful answers</p>
              <h2>Feel at home<br /><span>before you start.</span></h2>
              <p>These are educational self-help tools, not a replacement for professional care.</p>
            </div>
            <div className="quiet-questions">
              {homeFaq.map(item => <details key={item.question}>
                <summary>{item.question}<span aria-hidden="true">+</span></summary>
                <p>{item.answer}</p>
              </details>)}
            </div>
          </div>
        </section>

        <section className="quiet-finish container-page">
          <h2>One small step is enough.</h2>
          <Link href="/app" className="btn btn-primary">Open the free CBT toolkit <ArrowUpRight size={17} aria-hidden="true" /></Link>
          <ShareSite />
        </section>
      </main>
      <Footer compact />
    </>
  );
}
