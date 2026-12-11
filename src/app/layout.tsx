import { FontPreloads } from "@/components/font-preloads";
import Navbar from "@/components/nav";
import { SiteAtmosphere } from "@/components/site-atmosphere";
import styles from "@/components/site-atmosphere.module.css";
import { homeTitle, isPreview, siteUrl } from "@/lib/site-seo";
import { defaultTheme, themeInitScript } from "@/lib/themes";
import { Analytics } from "@vercel/analytics/next";
import { Link } from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./liquid-glass.css";
import "./portfolio-theme.css";
import "./sakura-theme.css";
import "./terminal-theme.css";
import "./arcade-theme.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: homeTitle,
  robots: isPreview ? { index: false, follow: true } : undefined,
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      data-theme={defaultTheme.id}
      data-color-scheme={defaultTheme.scheme}
      data-scroll-behavior="smooth"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className={styles.site}>
        <SiteAtmosphere />
        <FontPreloads />
        <Link href="#main-content" className="portfolio-skip">
          Skip to content
        </Link>
        <Navbar />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <Analytics />
      </body>
    </html>
  );
}
