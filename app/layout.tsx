import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./lampstand.css";
import "./compact.css";
import "./serene.css";
import "./inner-theme.css";
import { Toaster } from "sonner";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.defaultTitle,
    template: "%s | SereneMind CBT",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [...siteConfig.keywords],
  alternates: {
    canonical: "/",
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  openGraph: {
    title: siteConfig.defaultTitle,
    description: siteConfig.description,
    locale: "en_US",
    type: "website",
    siteName: siteConfig.name,
    url: "/",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "SereneMind CBT for women — private anxiety tools and mood tracking",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.defaultTitle,
    description: siteConfig.description,
    images: ["/twitter-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#FFF0F3",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/fonts/figtree-400-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/outfit-500-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
          "@context":"https://schema.org", "@graph":[
            {"@type":"Organization","@id":`${siteConfig.url}/#organization`,name:siteConfig.name,url:siteConfig.url,logo:`${siteConfig.url}/icon.png`,sameAs:[siteConfig.playStoreUrl]},
            {"@type":"WebSite","@id":`${siteConfig.url}/#website`,name:siteConfig.name,alternateName:"SereneMind CBT for Women",url:siteConfig.url,inLanguage:"en",publisher:{"@id":`${siteConfig.url}/#organization`}}
          ]}).replace(/</g,"\\u003c")}} />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
