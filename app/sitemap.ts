import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { storySlugs } from "@/lib/content/stories";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "", priority: 1, freq: "monthly" },
    { path: "/packages", priority: 0.9, freq: "monthly" },
    { path: "/stories", priority: 0.8, freq: "weekly" },
    { path: "/faq", priority: 0.6, freq: "monthly" },
    { path: "/inquiry", priority: 0.7, freq: "yearly" },
  ];

  const storyRoutes = storySlugs.map((slug) => ({
    path: `/stories/${slug}`,
    priority: 0.7,
    freq: "monthly" as const,
  }));

  return [...staticRoutes, ...storyRoutes].map(({ path, priority, freq }) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: freq,
    priority,
  }));
}
