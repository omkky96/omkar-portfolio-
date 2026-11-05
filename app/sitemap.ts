import type { MetadataRoute } from "next";
const url = process.env.NEXT_PUBLIC_SITE_URL || "https://omkky96.github.io";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url, lastModified: new Date() }];
}
