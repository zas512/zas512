import { absoluteUrl, isPreview } from "@/lib/site-seo";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: isPreview ? undefined : absoluteUrl("/sitemap.xml"),
  };
}
