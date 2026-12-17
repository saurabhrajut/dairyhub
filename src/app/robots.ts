import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/login", "/signup", "/profile", "/api/"],
    },
    sitemap: "https://dairyhub.co.in/sitemap.xml",
  };
}
