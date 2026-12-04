import type { Metadata } from "next";
import Script from "next/script";
import { personal, site } from "@/lib/content";
import { Preferences } from "@/components/Preferences";
import { SiteHeader } from "@/components/SiteHeader";
import { RevealEffects } from "@/components/RevealEffects";
import { Footer } from "@/components/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";
import "./globals.css";
import "./showcase.css";
import "./landscape.css";

export const metadata: Metadata = {
  metadataBase: new URL(personal.website),
  title: { default: site.seo.title, template: `%s | ${personal.displayName}` },
  description: site.seo.description,
  openGraph: {
    title: site.seo.title,
    description: site.seo.description,
    type: "website",
    locale: "en_IN",
    siteName: personal.displayName,
  },
  twitter: {
    card: "summary",
    title: site.seo.title,
    description: site.seo.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body id="top" className="antialiased">
        <Script
          id="portfolio-preferences"
          src="/preferences.js"
          strategy="beforeInteractive"
        />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Preferences>
          <SiteHeader />
          {children}
          <Footer />
          <ScrollToTop />
          <RevealEffects />
        </Preferences>
      </body>
    </html>
  );
}
