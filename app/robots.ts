import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data";

// Necesario para `output: "export"`: emite robots.txt estático en build time.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE.url}/sitemap.xml` };
}
