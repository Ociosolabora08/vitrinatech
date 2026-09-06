import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data";

// Necesario para `output: "export"`: emite sitemap.xml estático en build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE.url, lastModified: new Date(), changeFrequency: "weekly", priority: 1 }];
}
