import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  // Fixed date: update when the content changes, not on every build.
  const lastModified = new Date("2026-12-21");
  return [
    { url: "https://averyromain.com", lastModified, changeFrequency: "monthly", priority: 1 },
    { url: "https://averyromain.com/resume", lastModified, changeFrequency: "monthly", priority: 0.8 },
  ];
}
