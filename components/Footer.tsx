import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { BrandMark } from "@/components/BrandMark";

const COLUMNS = [
  {
    title: "CBT tools",
    links: [
      { href: "/app", label: "Open all tools" },
      { href: "/app/check-in", label: "Mood & anxiety check-in" },
      { href: "/app/journal", label: "Thought journal" },
      { href: "/app/breathing", label: "Guided breathing" },
      { href: "/app/fear-ladder", label: "Courage ladders" },
      { href: "/app/progress", label: "My progress" },
      { href: "/app/backup", label: "Encrypted backup & restore" },
    ],
  },
  {
    title: "Learn",
    links: [
      { href: "/cbt", label: "About CBT self-help" },
      { href: "/cbt/free-online-cbt-tools", label: "Free online CBT tools" },
      { href: "/cbt/online-thought-records", label: "Online thought records" },
      { href: "/cbt/thinking-traps", label: "Thinking traps" },
      { href: "/cbt/private-mood-tracking", label: "Private mood tracking" },
      { href: "/tools", label: "Free check-in tools" },
      { href: "/articles", label: "Articles" },
    ],
  },
  {
    title: "Women+ wellbeing",
    links: [
      { href: "/app/cycle", label: "Cycle reflections" },
      { href: "/app/life-stage", label: "Life-stage check-in" },
      { href: "/app/perimenopause", label: "Perimenopause toolkit" },
      { href: "/app/postpartum", label: "Postpartum pathway" },
      { href: "/app/relief-packs", label: "Quick relief packs" },
      { href: "/cbt/womens-wellbeing-and-cbt", label: "Women's wellbeing & CBT" },
    ],
  },
  {
    title: "Privacy & help",
    links: [
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms of use" },
      { href: "/app/community", label: "Support Circle status" },
      { href: "/delete-account", label: "Delete local data & account info" },
      { href: `mailto:${siteConfig.email}`, label: "Contact support" },
    ],
  },
];

export function Footer({ compact = false }: { compact?: boolean }) {
  if (compact) return <footer className="quiet-footer">
    <div className="container-page">
      <div className="quiet-footer-top">
        <Link href="/" className="brand" aria-label="SereneMind CBT home"><BrandMark /><span>Serene<span className="brand-accent">Mind</span></span></Link>
        <nav aria-label="Footer"><Link href="/app">Tools</Link><Link href="/cbt">Learn</Link><Link href="/articles">Articles</Link><Link href="/about">About</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><a href={`mailto:${siteConfig.email}`}>Contact</a></nav>
      </div>
      <p>© {new Date().getFullYear()} SereneMind CBT · Educational self-help, not therapy.</p>
      <p>If you are in immediate danger, contact local emergency services.</p>
    </div>
  </footer>;
  return (
    <footer className="site-footer">
      <div className="container-page">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" className="brand" aria-label="SereneMind CBT home">
              <BrandMark />
              <span>
                Serene<span className="brand-accent">Mind</span>
                <small>CBT tools that stay yours</small>
              </span>
            </Link>
            <p>
              Your mind. Your progress. Your device. Free CBT tools in your browser. No account needed for
              personal tools.
            </p>
            <p className="small">
              Prefer a mobile app?{" "}
              <a href={siteConfig.appStoreUrl} target="_blank" rel="noopener noreferrer">
                iOS
              </a>{" "}
              ·{" "}
              <a href={siteConfig.playStoreUrl} target="_blank" rel="noopener noreferrer">
                Android
              </a>
              . The webapp works without a download.
            </p>
          </div>
          <div className="button-row">
            <Link href="/app" className="btn btn-primary">
              Open free CBT tools
            </Link>
            <Link href="/app/backup" className="btn btn-secondary">
              Backup &amp; restore
            </Link>
          </div>
        </div>

        <nav className="footer-grid" aria-label="Footer">
          {COLUMNS.map((column) => (
            <div key={column.title} className="footer-col">
              <h2>{column.title}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} SereneMind CBT. Educational self-help tools, not therapy.</p>
          <p>
            If you are in immediate danger, contact local emergency services. Privacy questions:{" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
