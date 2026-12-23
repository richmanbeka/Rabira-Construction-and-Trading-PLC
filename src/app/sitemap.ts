import type { MetadataRoute } from "next";

const siteUrl = "https://www.rabcon.et";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
  ];
}
