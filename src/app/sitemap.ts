import { projects } from "@/lib/data";
import { absoluteUrl, projectPath } from "@/lib/site-seo";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/work", ...projects.map(({ slug }) => projectPath(slug))].map(
    (path) => ({ url: absoluteUrl(path) }),
  );
}
