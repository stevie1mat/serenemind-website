import { RelatedReading } from "@/components/RelatedReading";
import { toolSearchCopy } from "@/lib/content-links";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Lock } from "lucide-react";
import { allWorkspaceTools, findTool } from "@/lib/workspace";
import { siteConfig } from "@/lib/site";
import { RelatedTools } from "@/components/webapp/ui";
import { CheckInTool } from "@/components/webapp/CheckInTool";
import { JournalTool } from "@/components/webapp/JournalTool";
import { CopingCardsTool } from "@/components/webapp/CopingCardsTool";
import {
  ChallengesTool,
  ExperimentsTool,
  FearLadderTool,
  GoalsTool,
  HabitsTool,
} from "@/components/webapp/ActionTools";
import {
  AnchorPlanTool,
  AnxietyPlanTool,
  BoundaryScriptsTool,
  CareNotesTool,
} from "@/components/webapp/CareTools";
import {
  CycleTool,
  LifeStageCirclesTool,
  LifeStageTool,
  PerimenopauseTool,
  PostpartumTool,
  ReliefPacksTool,
} from "@/components/webapp/WomenTools";
import {
  BreathingTool,
  LearnLibraryTool,
  QuickReliefTool,
  RenneTool,
  ThinkingTrapsTool,
} from "@/components/webapp/CalmTools";
import { ProgressCenter } from "@/components/webapp/ProgressCenter";
import { BackupCenter } from "@/components/webapp/BackupCenter";
import { Community } from "@/components/webapp/Community";

export const dynamicParams = false;

export function generateStaticParams() {
  return allWorkspaceTools.map((tool) => ({ tool: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tool: string }>;
}): Promise<Metadata> {
  const { tool: slug } = await params;
  const tool = findTool(slug);
  if (!tool) {
    return { title: "Tool not found", robots: { index: false, follow: false } };
  }
  const title =
    tool.slug === "progress"
      ? "My Progress"
      : tool.slug === "backup"
        ? "Encrypted Backup & Restore"
        : tool.title;
  const searchCopy = toolSearchCopy[tool.slug];
  return {
    title: searchCopy?.title ?? title,
    description: searchCopy?.description ?? tool.description,
    alternates: { canonical: `/app/${tool.slug}` },
    robots: tool.indexable
      ? { index: true, follow: true }
      : { index: false, follow: true, googleBot: { index: false, follow: true } },
    openGraph: {
      title: searchCopy?.title ?? title,
      description: searchCopy?.description ?? tool.description,
      url: `/app/${tool.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: searchCopy?.title ?? title,
      description: searchCopy?.description ?? tool.description,
    },
  };
}

const TOOL_COMPONENTS: Record<string, React.ComponentType> = {
  "check-in": CheckInTool,
  journal: JournalTool,
  "coping-cards": CopingCardsTool,
  experiments: ExperimentsTool,
  "fear-ladder": FearLadderTool,
  challenges: ChallengesTool,
  goals: GoalsTool,
  habits: HabitsTool,
  "anchor-plan": AnchorPlanTool,
  "anxiety-plan": AnxietyPlanTool,
  cycle: CycleTool,
  "life-stage": LifeStageTool,
  perimenopause: PerimenopauseTool,
  postpartum: PostpartumTool,
  "care-notes": CareNotesTool,
  "boundary-scripts": BoundaryScriptsTool,
  breathing: BreathingTool,
  "quick-relief": QuickReliefTool,
  "relief-packs": ReliefPacksTool,
  "thinking-traps": ThinkingTrapsTool,
  "life-stage-circles": LifeStageCirclesTool,
  learn: LearnLibraryTool,
  renne: RenneTool,
  progress: ProgressCenter,
  backup: BackupCenter,
  community: Community,
};

export default async function ToolPage({
  params,
}: {
  params: Promise<{ tool: string }>;
}) {
  const { tool: slug } = await params;
  const tool = findTool(slug);
  if (!tool) notFound();
  const Component = TOOL_COMPONENTS[tool.slug];

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "SereneMind CBT", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "CBT tools", item: `${siteConfig.url}/app` },
      { "@type": "ListItem", position: 3, name: tool.title, item: `${siteConfig.url}/app/${tool.slug}` },
    ],
  };

  return (
    <article className={`tool-page${tool.slug === "community" ? " tool-page-community" : ""}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/app">Toolkit</Link>
        <span aria-hidden="true">/</span>
        <span>{tool.category}</span>
      </nav>
      {tool.slug !== "community" && <header className="tool-page-intro">
        <p className="eyebrow">{tool.category === "Women+" ? "Your wellbeing, your way" : "A little space for yourself"}</p>
        <h1>{tool.title}</h1>
        <p>{tool.description}</p>
        {tool.personal && (
          <p className="privacy-pill">
            <Lock size={14} aria-hidden="true" /> Saves in this browser only. No account.
          </p>
        )}
      </header>}
      {Component ? <Component /> : <p className="muted">This tool is being prepared.</p>}
      {tool.slug !== "community" && (tool.intro || tool.steps) && (
        <details className="card more-details tool-help">
          <summary>How this tool works</summary>
          {tool.intro && <p className="tool-intro">{tool.intro}</p>}
          {tool.steps && (
            <ol className="plain-list">
              {tool.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          )}
        </details>
      )}
      {tool.slug !== "community" && <details className="quiet-disclosure tool-resources">
        <summary>More guidance &amp; next steps</summary>
        <RelatedReading slug={tool.slug} />
        <RelatedTools slugs={tool.related} />
      </details>}
    </article>
  );
}
