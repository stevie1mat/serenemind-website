export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { articles } from "@/lib/articles";
import { allWorkspaceTools } from "@/lib/workspace";
import { freeTools } from "@/lib/tools";
import {scenarios,libraryTopics} from "@/lib/library/scenarios";
import { guides } from "@/lib/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {url:`${siteConfig.url}/period-health`,lastModified:new Date("2026-12-18"),changeFrequency:"monthly",priority:0.85},
    {url:`${siteConfig.url}/content-library`,changeFrequency:"weekly",priority:0.8},
    ...libraryTopics.map(topic=>({url:`${siteConfig.url}/topics/${topic.id}`,changeFrequency:"monthly" as const,priority:0.7})),
    ...scenarios.flatMap(item=>["articles","worksheets"].map(section=>({url:`${siteConfig.url}/${section}/${item.id}`,lastModified:new Date("2026-12-18"),changeFrequency:"monthly" as const,priority:0.65}))),
    {
      url: `${siteConfig.url}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/app`,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${siteConfig.url}/cbt`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...guides.map((guide) => ({
      url: `${siteConfig.url}/cbt/${guide.slug}`,
      lastModified: new Date(guide.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    {
      url: `${siteConfig.url}/tools`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteConfig.url}/articles`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    { url: `${siteConfig.url}/about`, changeFrequency: "monthly", priority: 0.5 },
    {
      url: `${siteConfig.url}/privacy`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.url}/terms`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    ...allWorkspaceTools
      .filter((tool) => tool.indexable)
      .map((tool) => ({
        url: `${siteConfig.url}/app/${tool.slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
    ...freeTools.map((tool) => ({
      url: `${siteConfig.url}/tools/${tool.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...articles.map((article) => ({
      url: `${siteConfig.url}/articles/${article.slug}`,
      lastModified: new Date(article.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
