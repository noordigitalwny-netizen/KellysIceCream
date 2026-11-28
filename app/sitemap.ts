import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://kellysicecream.com";
  const lastModified = new Date();

  const routes = [
    { url: `${baseUrl}`, priority: 1.0, changeFrequency: "daily" as const },
    { url: `${baseUrl}/menu`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/flavors`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/cakes`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/visit`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/explore`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/story`, priority: 0.7, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/accessibility`, priority: 0.5, changeFrequency: "yearly" as const },
    { url: `${baseUrl}/privacy`, priority: 0.5, changeFrequency: "yearly" as const },
  ];

  return routes.map((route) => ({
    ...route,
    lastModified,
  }));
}
