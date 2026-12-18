"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, Lock, Search, Wind, BookOpen, Leaf } from "lucide-react";
import { Header } from "@/components/Header";
import {
  CATEGORIES,
  allWorkspaceTools,
  workspaceTools,
  type ToolCategory,
} from "@/lib/workspace";
import { useProgress } from "./LocalProgressProvider";
import { LocalStatusPill, StorageNotice } from "./ui";

const WORKSPACE_NAV = [
  { href: "/app", label: "Toolkit" },
  { href: "/app/check-in", label: "Check-in" },
  { href: "/app/journal", label: "Thought journal" },
  { href: "/app/breathing", label: "Breathing" },
  { href: "/app/quick-relief", label: "Quick relief" },
  { href: "/app/progress", label: "My progress" },
  { href: "/app/backup", label: "Backup & restore" },
];

function BackupReminder() {
  const progress = useProgress();
  return (
    <div className="notice reminder-banner" role="status">
      <p>
        <strong>Progress changed since your last successful encrypted backup.</strong> Make a new encrypted
        backup when you are ready. A backup only includes progress up to the time you create it.
      </p>
      <div className="button-row">
        <Link href="/app/backup" className="btn btn-primary btn-small">
          Download backup
        </Link>
        <button
          type="button"
          className="btn btn-ghost btn-small"
          onClick={() => void progress.dismissBackupReminder()}
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}

export function Workspace({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/app";
  const progress = useProgress();

  return (
    <div className="workspace-shell">
      <Header />
      <nav className="workspace-nav" aria-label="Workspace navigation">
        <div className="container-page workspace-nav-inner">
          <div className="workspace-nav-links">
            {WORKSPACE_NAV.filter(item => ["/app", "/app/progress", "/app/backup"].includes(item.href)).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="workspace-nav-link"
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
            <details className="workspace-switcher" key={pathname}>
              <summary>Switch tool <span aria-hidden="true">⌄</span></summary>
              <div className="workspace-switcher-menu">
                {WORKSPACE_NAV.filter(item => !["/app", "/app/progress", "/app/backup"].includes(item.href)).map(item => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>{item.label}</Link>)}
                <Link href="/app/cycle" aria-current={pathname === "/app/cycle" ? "page" : undefined}>Cycle journal</Link>
                <Link href="/app/community" aria-current={pathname === "/app/community" ? "page" : undefined}>Support circle</Link>
                <Link href="/app">Explore all tools →</Link>
              </div>
            </details>
          </div>
          <LocalStatusPill />
        </div>
      </nav>
      <div className="container-page workspace-banner-area no-print">
        {progress.showBackupReminder && <BackupReminder />}
      </div>
      <main id="main-content" className="workspace-main">
        <div className="container-page">
          {children}
          <p className="care-note">
            Self-help tools, not therapy. If you are in immediate danger, contact local emergency services.
            Personal entries stay in this browser unless you export or back them up.
          </p>
        </div>
      </main>
      <footer className="workspace-footer no-print">
        <div className="container-page workspace-footer-inner">
          <p>
            <Lock size={14} aria-hidden="true" /> Personal progress stays on this device. No account is
            needed.
          </p>
          <nav aria-label="Workspace footer">
            <Link href="/privacy">Privacy</Link>
            <Link href="/app/backup">Encrypted backup</Link>
            <Link href="/app/progress">Delete local progress</Link>
            <Link href="/cbt">Learn CBT</Link>
            <Link href="/">Home</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

const STARTING_TOOLS = [
  { slug: "breathing", title: "Take a breath", text: "A gentle guided pause.", icon: Wind },
  { slug: "journal", title: "Untangle a thought", text: "Find a kinder perspective.", icon: BookOpen },
  { slug: "cycle", title: "Notice your patterns", text: "Reflect on your mood and cycle.", icon: Leaf },
];

export function Dashboard() {
  const [showLibrary, setShowLibrary] = useState(false);
  const [category, setCategory] = useState("All tools");
  const [search, setSearch] = useState("");
  const [urlApplied, setUrlApplied] = useState(false);

  useEffect(() => {
    if (urlApplied) return;
    setUrlApplied(true);
    const requested = new URLSearchParams(window.location.search).get("category");
    if (requested === "all" || CATEGORIES.includes(requested as ToolCategory)) {
      setCategory(requested === "all" ? "All tools" : requested!);
      setShowLibrary(true);
    }
  }, [urlApplied]);

  const needle = search.trim().toLowerCase();
  const grouped = CATEGORIES.filter(item => category === "All tools" || category === item)
    .map(item => ({category:item, tools:allWorkspaceTools.filter(tool => tool.category === item &&
      (!needle || `${tool.title} ${tool.description} ${tool.category}`.toLowerCase().includes(needle)))}))
    .filter(group => group.tools.length > 0);

  return <div className="dashboard dashboard-quiet">
    <StorageNotice />
    <section className="dashboard-hero">
      <div className="dashboard-hero-copy">
        <p className="eyebrow">Your space for today</p>
        <h1>Start where<br />you are.</h1>
        <p>A small check-in is enough. How are you feeling today?</p>
        <Link href="/app/check-in" className="btn btn-primary">Check in with yourself <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </div>
      <div className="toolkit-start-panel">
        <h2>Or take a quiet moment.</h2>
        <div className="toolkit-start-list">
          {STARTING_TOOLS.map(tool => {
            const Icon = tool.icon;
            return <Link href={`/app/${tool.slug}`} key={tool.slug} className="toolkit-start-row">
              <span className="toolkit-start-icon"><Icon size={21} aria-hidden="true" /></span>
              <span><strong>{tool.title}</strong><small>{tool.text}</small></span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>;
          })}
        </div>
      </div>
    </section>

    <div className="toolkit-library-toggle">
      <button type="button" className="btn btn-secondary" aria-expanded={showLibrary} aria-controls="toolkit-library" onClick={() => setShowLibrary(value => !value)}>{showLibrary ? "Close tool library" : "Explore all tools"}<span aria-hidden="true">{showLibrary ? "−" : "+"}</span></button>
    </div>
    {showLibrary && <section id="toolkit-library" aria-labelledby="toolkit-heading" className="toolkit-library">
      <div className="section-row">
        <h2 id="toolkit-heading" className="section-title">Find what you need.</h2>
        <label className="search-box"><Search size={16} aria-hidden="true" /><span className="sr-only">Search tools</span>
          <input type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Search tools" />
        </label>
      </div>
      <div className="filter-row" role="group" aria-label="Tool categories">
        {["All tools", ...CATEGORIES].map(item => <button key={item} type="button" className={`filter-chip ${category === item ? "is-active" : ""}`} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
      </div>
      {grouped.length ? grouped.map(group => <div className="tool-group" key={group.category}>
        <h3 className="group-title">{group.category}</h3>
        <div className="tool-grid">{group.tools.map(tool => <ToolCard key={tool.slug} tool={tool} />)}</div>
      </div>) : <p className="muted">No tools found. Try another search or category.</p>}
    </section>}
  </div>;
}

function ToolCard({ tool }: { tool: (typeof workspaceTools)[number] }) {
  return (
    <Link href={`/app/${tool.slug}`} className="card tool-card">
      <div className="tool-card-head">
        <span className="tag">{tool.category}</span>
        {tool.personal && <Lock size={14} aria-hidden="true" />}
      </div>
      <h3>{tool.title}</h3>
      <p className="muted small">{tool.description}</p>
      <span className="tool-card-link">
        Open tool <ArrowUpRight size={14} aria-hidden="true" />
      </span>
    </Link>
  );
}
