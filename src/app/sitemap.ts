import type { MetadataRoute } from "next";

const siteUrl = "https://example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
  ];
}
