import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { JsonLd } from "@/components/site/json-ld";
import { SiteFrame } from "@/components/site/site-frame";
import { imageLibrary, seoKeywords, siteConfig } from "@/lib/site";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0D10",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Thomas Everette Jr., LLC | Real Estate Investment & Development",
    template: "%s | Thomas Everette Jr., LLC",
  },
  description: siteConfig.description,
  keywords: seoKeywords,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Thomas Everette Jr., LLC",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
    images: [{ url: imageLibrary.hero, alt: "Real estate development and investment by Thomas Everette Jr., LLC" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

// The request nonce comes from middleware and is required by the production CSP
// for the server-rendered JSON-LD script. Reading that request header makes the
// root layout dynamic; public content itself remains server-rendered and does
// not depend on client-only fetching.
export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const requestHeaders = await headers();
  const nonce = requestHeaders.get("x-nonce") || undefined;
  const pathname = requestHeaders.get("x-pathname") || "/";
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <JsonLd nonce={nonce} pathname={pathname} />
        <SiteFrame>{children}</SiteFrame>
      </body>
    </html>
  );
}
