import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const site = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (!site) return [];
  const routes = ["/", "/about", "/services", "/how-we-work", "/flagship", "/case-studies", "/contact", "/book", "/privacy", "/terms"];
  return routes.map((route) => ({ url: `${site}${route}`, changeFrequency: route === "/" ? "weekly" : "monthly", priority: route === "/" ? 1 : route === "/contact" ? 0.9 : 0.7 }));
}
