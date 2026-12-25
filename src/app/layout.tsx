import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import { SanityLive } from "@/sanity/live";
import "./globals.css";

const constructionBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ConstructionBusiness",
  name: "Rabira Construction and Trading PLC",
  url: "https://www.rabcon.et",
  logo: "https://www.rabcon.et/images/rabira-logo.png",
  foundingDate: "2025-10",
  telephone: ["+251935888889", "+251919195245"],
  email: "rabiraconstruction@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bole Sub-City, Woreda 14",
    addressLocality: "Addis Ababa",
    addressCountry: "ET",
  },
  founder: {
    "@type": "Person",
    name: "Enawu Dase Juki",
  },
  identifier: {
    "@type": "PropertyValue",
    propertyID: "Commercial Registration Number",
    value: "AACATB/2/0232827/2018",
  },
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
  title: "Rabira Construction & Trading PLC",
  metadataBase: new URL("https://www.rabcon.et"),
  description: "Construction, civil engineering and trading services in Ethiopia.",
  alternates: {
    canonical: "https://www.rabcon.et",
  },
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
    title: "Rabira Construction & Trading PLC",
    description: "Water works, road and building construction, plus licensed import and export trading in Ethiopia.",
    type: "website",
    locale: "en_US",
    url: "https://www.rabcon.et",
    images: [
      {
        url: "https://www.rabcon.et/images/rabira-logo.png",
        alt: "Rabira Construction and Trading PLC logo",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(constructionBusinessSchema).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <Suspense fallback={null}>
          <SanityLive />
        </Suspense>
      </body>
    </html>
  );
}
