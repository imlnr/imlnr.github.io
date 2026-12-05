import type { Metadata } from "next";
import Script from "next/script";
import { personal, site } from "@/lib/content";
import { Preferences } from "@/components/Preferences";
import { SiteHeader } from "@/components/SiteHeader";
import { RevealEffects } from "@/components/RevealEffects";
import { Footer } from "@/components/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";
import { ProjectNavigation } from "@/components/ProjectNavigation";
import "./globals.css";
import "./showcase.css";
import "./landscape.css";
import "./refinements.css";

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
    images: [
      {
        url: "/images/social-card.png",
        width: 1200,
        height: 630,
        alt: `${personal.displayName} — ${personal.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/social-card.png"],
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
        <link
          rel="preload"
          href="/fonts/inter-400.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/space-grotesk-600.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "@id": `${personal.website}/#person`,
              name: personal.name,
              alternateName: personal.brand,
              url: personal.website,
              image: new URL(personal.portrait, personal.website).href,
              jobTitle: personal.role,
              sameAs: personal.socials.map((social) => social.url),
              homeLocation: { "@type": "Place", name: personal.location },
              knowsAbout: personal.hero.technologies,
            }).replace(/</g, "\\u003c"),
          }}
        />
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
          <ProjectNavigation />
        </Preferences>
      </body>
    </html>
  );
}
