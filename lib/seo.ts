import type { Metadata } from "next";
import { siteConfig } from "./site";

/** Consistent, page-specific social previews and canonical URLs. */
export function publicPageMetadata({ title, description, path, image = "/opengraph-image", type = "website", publishedTime, modifiedTime, keywords }: {
  title: string; description: string; path: string; image?: string; type?: "website" | "article";
  publishedTime?: string; modifiedTime?: string; keywords?: readonly string[];
}): Metadata {
  const imageUrl = new URL(image, siteConfig.url).toString();
  return {
    title, description, keywords: keywords ? [...keywords] : undefined,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${siteConfig.name}`, description, url: path, type,
      images: [{ url: imageUrl }], ...(type === "article" ? { publishedTime, modifiedTime } : {}) },
    twitter: { card: "summary_large_image", title: `${title} | ${siteConfig.name}`, description, images: [imageUrl] },
  };
}

export const guideSearchTitles: Record<string, string> = {
  "free-online-cbt-tools": "Free Online CBT Tools: Where to Start",
  "cbt-exercises-without-signup": "CBT Exercises Without Signup",
  "online-thought-records": "Online Thought Records: A CBT Guide",
  "thinking-traps": "Thinking Traps: Examples & CBT Exercises",
  "fear-ladders-and-behavioural-experiments": "Fear Ladders & Behavioural Experiments",
  "private-mood-tracking": "Private Mood Tracking Without an Account",
  "cbt-journaling": "CBT Journaling: Prompts & Examples",
  "womens-wellbeing-and-cbt": "CBT for Women: Mood, Cycles & Life Changes",
};
