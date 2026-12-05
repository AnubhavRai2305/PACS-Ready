import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://pacs-ready.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/check", "/how-it-works", "/faq", "/about"];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/check" ? "daily" : "weekly",
    priority: route === "/" ? 1 : route === "/check" ? 0.9 : 0.7,
  }));
}
