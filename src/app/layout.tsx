import type { Metadata } from "next";
import localFont from "next/font/local";
import { cacheTag } from "next/cache";
import { Suspense } from "react";
import "./globals.css";
import { getSiteContent } from "@/lib/site-content";

const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  "use cache";
  cacheTag("site-content");
  const content = await getSiteContent();
  return {
    robots: { index: false, follow: false },
    title: content.seo.title,
    metadataBase: new URL("https://example.com"),
    description: content.seo.description,
    alternates: { canonical: "https://example.com" },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icon.png", type: "image/png", sizes: "512x512" },
        { url: "/icon-48.png", type: "image/png", sizes: "48x48" },
        { url: "/icon-96.png", type: "image/png", sizes: "96x96" },
        { url: "/icon-144.png", type: "image/png", sizes: "144x144" },
      ],
      apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
    },
    openGraph: {
      title: content.seo.title,
      description: content.seo.description,
      type: "website",
      locale: "en_US",
      url: "https://example.com",
      images: [{ url: content.brandImage, alt: `${content.brandName} logo` }],
    },
  };
}

async function BusinessSchema() {
  const content = await getSiteContent();
  const constructionBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ConstructionBusiness",
    name: content.brandName,
    url: "https://example.com",
    logo: content.brandImage,
    telephone: content.contact.phones,
    email: content.contact.email,
    address: { "@type": "PostalAddress", streetAddress: content.contact.address, addressLocality: "Addis Ababa", addressCountry: "ET" },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(constructionBusinessSchema).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Suspense fallback={null}><BusinessSchema /></Suspense>
        {children}
      </body>
    </html>
  );
}
