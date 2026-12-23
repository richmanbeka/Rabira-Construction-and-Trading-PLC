import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import { SanityLive } from "@/sanity/live";
import "./globals.css";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Rabira Construction & Trading PLC",
  url: "https://www.rabcon.et",
  logo: "https://www.rabcon.et/icon.png",
  email: "info@rabcon.et",
  telephone: "+251-935-888-889",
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
  title: "Rabira Construction & Trading PLC",
  metadataBase: new URL("https://www.rabcon.et"),
  description: "Construction, civil engineering and trading services in Ethiopia.",
  openGraph: {
    title: "Rabira Construction & Trading PLC",
    description: "Water works, road and building construction, plus licensed import and export trading in Ethiopia.",
    type: "website",
    locale: "en_US",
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
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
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
