import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from "@/components/google-analytics";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { HREFLANG, businessJsonLd, getSiteUrl, jsonLdScript } from "@/lib/seo";
import { SEO } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = getSiteUrl();
const DEFAULT_GOOGLE_SITE_VERIFICATION = "NhNHLRiWK9o_Ec1U5SSPPs6Uj0uqvcUsvIpv6M2ziK0";
const googleSiteVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || DEFAULT_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: SEO.title,
  description: SEO.description,
  applicationName: "Canseco Yard Care LLC",
  alternates: {
    canonical: "/",
    languages: {
      en: HREFLANG.en,
      es: HREFLANG.es,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Canseco Yard Care LLC",
    title: SEO.title,
    description: SEO.description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Canseco Yard Care LLC — landscaping in Woodburn, Portland, and surrounding Oregon cities",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO.title,
    description: SEO.description,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  ...(googleSiteVerification ? { verification: { google: googleSiteVerification } } : {}),
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = businessJsonLd(siteUrl);

  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
        <GoogleAnalytics />
        <div className="min-h-screen bg-slate-50 text-slate-900">
          <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
            <div className="absolute left-1/2 top-[-10rem] h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-emerald-200/50 blur-3xl" />
            <div className="absolute right-[-10rem] top-[20rem] h-[24rem] w-[24rem] rounded-full bg-sky-200/40 blur-3xl" />
          </div>
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
