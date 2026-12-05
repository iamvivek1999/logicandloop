import { ViewTransition } from "react";
import type { Metadata, Viewport } from "next";
import "@fontsource-variable/funnel-display";
import "@fontsource-variable/funnel-sans";
import "@fontsource-variable/funnel-sans/wght-italic.css";
import "@fontsource-variable/source-serif-4";
import "./globals.css";
import "./refresh.css";
import "./nav.css";
import "./system.css";
import "./v2.css";
import "./intro.css";
import "./type.css";
import "./glass.css";
import "./cta.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Dock from "@/components/Dock";
import Consent from "@/components/Consent";
import Motion from "@/components/Motion";
import Analytics from "@/components/Analytics";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import SmoothScroll from "@/components/fx/SmoothScroll";
import Intro from "@/components/Intro";
import Glass from "@/components/Glass";
import { INTRO_SEEN } from "@/lib/intro";
import { CTA_LOOK, CTA_TRY_KEY } from "@/lib/cta";
import { baseOpenGraph, NOTE_KEY, site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Logic & Loop | Technology services for software engineering, AI and automation",
    template: "%s | Logic & Loop",
  },
  description: site.description,
  // Each page points at its own address as the canonical one.
  alternates: { canonical: "./" },
  robots: { index: true, follow: true },
  // Set these two in Vercel (Settings, Environment Variables) with the codes
  // Google Search Console and Bing Webmaster Tools give you.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  openGraph: {
    ...baseOpenGraph,
    title: "Logic & Loop | We write the logic. Your business runs the loop.",
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
};

// Tells search engines this site is one organisation called Logic & Loop.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      alternateName: site.alternateNames,
      url: site.url,
      logo: `${site.url}/icon.svg`,
      description: site.description,
      email: site.email,
      ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
      founder: site.leaders.map((l) => ({ "@type": "Person", name: l.name, jobTitle: l.role, sameAs: [l.linkedin] })),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      alternateName: site.alternateNames,
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The inline script below and components/Motion.tsx add classes to <html> before React hydrates.
    <html lang="en" data-scroll-behavior="smooth" data-cta={CTA_LOOK} suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{localStorage.getItem("${NOTE_KEY}")&&document.documentElement.classList.add("note-off")}catch(e){}`,
          }}
        />
        {/* Decides before first paint whether the intro plays (components/Intro.tsx). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var q=new URLSearchParams(location.search).get("intro");if(q==="1"||(q!=="0"&&!sessionStorage.getItem("${INTRO_SEEN}")&&!matchMedia("(prefers-reduced-motion: reduce)").matches))document.documentElement.classList.add("intro-on")}catch(e){}`,
          }}
        />
        {/* Development only: the button look being tried in the lab (/lab/cta) shows on every page. */}
        {process.env.NODE_ENV !== "production" && (
          <script
            dangerouslySetInnerHTML={{
              __html: `try{var c=localStorage.getItem("${CTA_TRY_KEY}");if(c)document.documentElement.dataset.cta=c}catch(e){}`,
            }}
          />
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <Intro />
        <main id="main"><ViewTransition>{children}</ViewTransition></main>
        <Footer />
        <Dock />
        <Glass />
        <Consent />
        <Analytics />
        <VercelAnalytics />
        <Motion />
        <SmoothScroll />
      </body>
    </html>
  );
}
