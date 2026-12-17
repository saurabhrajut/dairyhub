import type { MetadataRoute } from "next";

// Only real, public routes are listed. Category/topic content currently
// opens in modals on the homepage (no per-topic URLs yet), so listing
// category URLs here would point search engines at pages that do not
// exist. Add topic URLs here when per-topic routing ships.
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://dairyhub.co.in";
  return [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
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
