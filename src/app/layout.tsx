import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { NeonDoodle } from "@/components/motion/NeonDoodle";
import { SiteLoader } from "@/components/motion/SiteLoader";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/env";
import { LOADING_SCRIPT } from "@/lib/pageLoading";
import "./globals.css";

const shippori = localFont({
  src: "./fonts/shippori-mincho-b1-800-latin.woff2",
  weight: "800",
  variable: "--font-shippori",
});

// Holds only the Japanese characters that the site uses.
const shipporiJapanese = localFont({
  src: "./fonts/shippori-mincho-b1-800-japanese.woff2",
  weight: "800",
  variable: "--font-shippori-japanese",
});

const zen = localFont({
  src: [
    { path: "./fonts/zen-kaku-gothic-new-400-latin.woff2", weight: "400" },
    { path: "./fonts/zen-kaku-gothic-new-700-latin.woff2", weight: "700" },
  ],
  variable: "--font-zen",
});

const title = `${site.name}, ${site.jobTitle}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl ?? "http://localhost:3000"),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { title, description: site.description, siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image" },
  // Only the live site, which sets SITE_URL, may appear in search results.
  robots: siteUrl ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0c0b0d" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${shippori.variable} ${shipporiJapanese.variable} ${zen.variable}`}
      // LOADING_SCRIPT adds an attribute here before React starts.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: LOADING_SCRIPT }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-50 bg-paper px-4 py-3 font-bold text-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
        <SmoothScroll />
        <NeonDoodle />
        <SiteLoader />
      </body>
    </html>
  );
}
