import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://rayhms.com"),
  title: {
    default: "RayHMS — Healthcare Operating System & Branded Hospital Website (India)",
    template: "%s | RayHMS",
  },
  description:
    "All-in-one Indian Hospital Management System (HMS) with Dual-Engine GST billing (SAC 9993 + HSN 3004), 10-second e-Rx EMR, IPD bed matrix, Lobby TV voice queue, Meta WhatsApp Cloud API, and a custom-domain hospital website in 48 hours.",
  keywords: [
    "Hospital Management System India",
    "Indian HMS software",
    "Clinic OPD EMR software",
    "Hospital GST billing software",
    "WhatsApp e-prescription software",
    "IPD bed management system",
    "ABDM ABHA compliant HMS",
    "RayHMS",
    "Raylancer Services",
  ],
  authors: [{ name: "Raylancer Services OPC Private Limited", url: "https://raylancer.com" }],
  creator: "Raylancer Services OPC Private Limited",
  publisher: "RayHMS",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://rayhms.com",
    siteName: "RayHMS",
    title: "RayHMS — Complete Healthcare OS & Branded Hospital Website",
    description:
      "Run OPD, IPD, dual-engine Indian GST billing, and pharmacy in one cloud OS — plus your own branded hospital website (yourhospital.com) live in 48 hours.",
    images: [
      {
        url: "/assets/hero-3d.jpg",
        width: 1200,
        height: 630,
        alt: "RayHMS Cloud Hospital Operating System and Branded Website Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RayHMS — Complete Healthcare OS & Branded Hospital Website",
    description:
      "Dual-Engine Indian GST, WhatsApp e-Rx, Lobby TV Voice Queue, IPD Bed Matrix & Custom Hospital Website.",
    images: ["/assets/hero-3d.jpg"],
  },
  icons: {
    icon: "/assets/rayhms-icon.png",
    apple: "/assets/rayhms-icon.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "RayHMS — Raylancer Services OPC Private Limited",
      url: "https://rayhms.com",
      logo: "https://rayhms.com/assets/rayhms-logo.png",
      email: "sales@rayhms.com",
      telephone: "+91-83182-70300",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lucknow",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
    },
    {
      "@type": "SoftwareApplication",
      name: "RayHMS Healthcare Operating System",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Cloud, Windows, macOS, Android, iOS",
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "INR",
        lowPrice: "14999",
        highPrice: "49999",
        offerCount: "3",
      },
      description:
        "Turnkey Indian Hospital Management System with Dual-Engine GST billing, 10-second rapid EMR, IPD bed matrix, Lobby TV voice queue, and custom-domain hospital website.",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
