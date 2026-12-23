import type { MetadataRoute } from "next";

const siteUrl = "https://rabcon.et";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
  ];
}
