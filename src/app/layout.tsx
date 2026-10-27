import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { site } from "@/content/site";
import { getPublishedChrome } from "@/puck/getPublishedPage";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    type: "website",
    locale: "en",
    siteName: site.name,
  },
  robots: { index: true, follow: true },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const chrome = await getPublishedChrome();
  return (
    <html lang="en">
      <head>
        {/* The wordmark is above the fold on every page. */}
        <link
          rel="preload"
          href="/fonts/Coax-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      {/* Browser extensions (ColorZilla sets cz-shortcut-listen) mutate body before hydration. */}
      <body suppressHydrationWarning>
        <a href="#main" className="sr-only focus:not-sr-only label shell">
          Skip to content
        </a>

        <SmoothScroll />
        <RevealOnScroll />
        <Header chrome={chrome} />
        <main id="main">{children}</main>
        <Footer chrome={chrome} />
      </body>
    </html>
  );
}
