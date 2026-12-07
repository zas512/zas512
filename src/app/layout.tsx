import { FontPreloads } from "@/components/font-preloads";
import Navbar from "@/components/nav";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: "Zain Ali | Full-Stack Engineer",
  description:
    "Portfolio of Zain Ali, a full-stack engineer building React and Next.js apps, Python APIs, and real-time voice systems.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html suppressHydrationWarning lang="en">
      <body className="dark">
        <FontPreloads />
        <a href="#main-content" className="portfolio-skip">
          Skip to content
        </a>
        <Navbar />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <Analytics />
      </body>
    </html>
  );
}
