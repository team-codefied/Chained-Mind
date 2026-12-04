import type { Metadata, Viewport } from "next";
import { Arimo } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL, AUTHOR, FACEBOOK_URL, INSTAGRAM_URL } from "@/lib/site";

// Helvetica is the primary face (system); Arimo is a metric-compatible fallback for devices without it.
const arimo = Arimo({ subsets: ["latin"], variable: "--font-arimo", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Michael Oleniacz | Author of CHAINED MIND: Manipulated Under Pressure",
    template: "%s | Michael Oleniacz",
  },
  description:
    "Official website of author Michael Oleniacz. Discover CHAINED MIND: Manipulated Under Pressure, a raw, first-person memoir of addiction, psychological struggle and incarceration.",
  keywords: ["Michael Oleniacz", "Chained Mind", "Manipulated Under Pressure", "memoir", "autobiography", "addiction memoir", "incarceration memoir", "author"],
  authors: [{ name: AUTHOR }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: AUTHOR,
    title: "Michael Oleniacz | Author of CHAINED MIND",
    description: "Some chains are invisible. Discover the story behind CHAINED MIND: Manipulated Under Pressure.",
    images: [{ url: "/images/chained-mind-cover.jpg", width: 1323, height: 2000, alt: "CHAINED MIND book cover by Michael Oleniacz" }],
  },
  twitter: { card: "summary_large_image", title: "Michael Oleniacz | Author of CHAINED MIND", images: ["/images/chained-mind-cover.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#0A2031", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={arimo.variable}>
      <body className="min-h-screen overflow-x-hidden">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              { "@type": "WebSite", name: AUTHOR, url: SITE_URL },
              {
                "@type": "Person",
                name: AUTHOR,
                url: SITE_URL,
                birthPlace: "Kolbuszowa, Poland",
                jobTitle: "Author",
                sameAs: [FACEBOOK_URL, INSTAGRAM_URL].filter(Boolean),
              },
            ],
          }}
        />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ivory focus:px-4 focus:py-2 focus:text-midnight">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
