import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
  const routes = [
    { path: "/", priority: 1, changeFrequency: "weekly" as const },
    { path: "/fonctionnalites", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/tarifs", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/demo", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/a-propos", priority: 0.6, changeFrequency: "yearly" as const },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.7, changeFrequency: "yearly" as const },
  ];
  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}
