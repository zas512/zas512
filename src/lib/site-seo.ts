import type { Metadata } from "next";
import { profile } from "./data";

export const siteUrl = new URL(
  process.env.SITE_URL || "https://zainali-dev.vercel.app"
);
export const isPreview = process.env.VERCEL_ENV === "preview";

export const homeTitle = `${profile.name} | Full-Stack AI Engineer`;
export const homeDescription =
  "Zain Ali is a full-stack AI engineer based in Pakistan and open to remote roles worldwide. Explore his work on SaaS products, applied AI, and real-time voice systems.";

export const absoluteUrl = (path: string) => new URL(path, siteUrl).href;
export const personId = absoluteUrl("/#zain-ali");
export const projectPath = (slug: string) => `/work/${slug}`;

export function pageMetadata({
  title,
  description,
  path,
  image
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const images = image
    ? [{ url: image, alt: `${title} project preview` }]
    : [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: homeTitle
        }
      ];

  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type: "website",
      title,
      description,
      url: absoluteUrl(path),
      siteName: `${profile.name} — Portfolio`,
      locale: "en_US",
      images
    },
    twitter: { card: "summary_large_image", title, description, images }
  };
}
