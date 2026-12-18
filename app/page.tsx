import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Lock, KeyRound, Leaf } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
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
  { question: "Which CBT tool should I start with?", answer: "Use a mood check-in to describe today, a thought journal to examine one worry, or care notes to prepare a question. Choose the tool that fits your next step; there is no required sequence." },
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
              <p className="hero-lead">Free CBT tools for women navigating anxiety, overthinking and everyday overwhelm. Check in, track your mood and take one small step.</p>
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

        <section className="quiet-section" id="progress">
          <div className="container-page quiet-split">
            <div className="quiet-copy">
              <p className="eyebrow">Your space. Your pace.</p>
              <h2>Your progress<br /><span>stays yours.</span></h2>
              <p>Your entries stay in this browser. No account, no uploading your personal notes.</p>
              <Link href="/privacy" className="quiet-link">How we protect your privacy <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
            <div className="quiet-panel">
              <Lock className="quiet-feature-icon" size={28} aria-hidden="true" />
              <h3>A little peace of mind.</h3>
              <p>Keep a password-protected backup somewhere safe, so your progress can come with you.</p>
              <Link href="/app/backup" className="quiet-action"><KeyRound size={18} aria-hidden="true" /> Backup &amp; restore <span aria-hidden="true">→</span></Link>
              <p className="quiet-note">Clearing site data or losing your device can erase entries. We can’t recover a forgotten backup password.</p>
            </div>
          </div>
        </section>

        <section className="quiet-section" id="about-cbt">
          <div className="container-page quiet-split quiet-split-reverse">
            <div className="quiet-copy">
              <p className="eyebrow">Made for your everyday</p>
              <h2>Support for women.<br /><span>Through every season.</span></h2>
              <p>Work towards a calmer mind with one small step you choose: a mood check-in, a thought journal or notes for a care conversation. Cycle reflections describe your experience without assuming hormones explain every feeling.</p>
              <Link href="/cbt/womens-wellbeing-and-cbt" className="quiet-link">Learn about CBT for women <ArrowUpRight size={17} aria-hidden="true" /></Link>
              <p><Link href="/period-health" className="quiet-link">Period health facts and myths →</Link></p>
            </div>
            <div className="quiet-panel quiet-reflection">
              <Leaf className="quiet-feature-icon" size={28} aria-hidden="true" />
              <p className="quiet-reflection-prompt">A little space for what you’re carrying.</p>
              <p>Cycle reflections, perimenopause, postpartum and the everyday mental load.</p>
              <Link href="/app/cycle" className="quiet-action">Open your private cycle journal <span aria-hidden="true">→</span></Link>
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
              <details>
                <summary>How do CBT-informed tools work?<span aria-hidden="true">+</span></summary>
                <p>CBT means cognitive behavioural therapy. These exercises use ideas about the connections between thoughts, feelings and actions. For example, a thought journal separates what happened from a prediction such as “Everyone will think I failed,” then helps you consider a fairer response and a practical action.</p>
                <p>A short app exercise is not the same as therapy with a qualified professional. It does not diagnose a condition, promise symptom relief or replace assessment of physical symptoms.</p>
                <p>Read the <a href="https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/">NHS introduction to self-help CBT techniques</a> for background, or see <Link href="/about">how SereneMind content is written and sourced</Link>. The NHS does not endorse this app.</p>
              </details>
              <details>
                <summary>Where can I find guides for my situation?<span aria-hidden="true">+</span></summary>
                <p>The <Link href="/content-library">practical guide and worksheet library</Link> covers situations such as an <Link href="/articles/work-boundaries-an-after-hours-message">after-hours work message</Link>, <Link href="/articles/rest-guilt-feeling-guilty-after-saying-no">guilt after saying no</Link> and <Link href="/articles/sleep-wind-down-a-task-coming-to-mind-at-bedtime">remembering a task at bedtime</Link>. Each guide offers a concrete next step and a private worksheet you can adapt.</p>
                <p>The <Link href="/period-health">period-health guides</Link> separate medical information from emotional support. Use appointment notes to prepare for a healthcare conversation; do not wait for an exercise or tracking pattern before seeking appropriate care.</p>
              </details>
            </div>
          </div>
        </section>

        <section className="quiet-finish container-page">
          <h2>One small step is enough.</h2>
          <Link href="/app" className="btn btn-primary">Open the free CBT toolkit <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </section>
      </main>
      <Footer compact />
    </>
  );
}
