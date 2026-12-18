// Hinglish language deploy trigger (2026-12-19)
import type { MetadataRoute } from "next";
import { TOPIC_SLUGS } from "@/lib/topic-slugs";

// Category/topic content opens via shareable deep links on the homepage
// (/?topic=<slug>), so those URLs are real and reachable. Guest users see
// the sign-up lock for locked topics; the link itself resolves correctly.
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://dairyhub.co.in";
  const topicUrls = Object.values(TOPIC_SLUGS).map((slug) => ({
    url: `${baseUrl}/?topic=${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  return [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...topicUrls,
    { url: `${baseUrl}/employers`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/contact`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/privacy`, changeFrequency: "yearly", priority: 0.4 },
    {
      url: `${baseUrl}/privacy.html`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms.html`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
