import type { Metadata } from "next";
import { Old_Standard_TT, Karla } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";

const oldStandardTT = Old_Standard_TT({
  variable: "--font-serif",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const karla = Karla({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Salt Creek Advisory - Succession Planning & Exit Advisory",
  description: "Honest guidance for M&A and business succession. Combining Vanderbilt-educated expertise from investment banking and private equity with AI technology and personal relationships. Serving business owners and PE firms in La Grange Park, Illinois.",
  keywords: ["succession planning", "exit advisory", "M&A facilitation", "business succession", "private equity", "business sale", "Midwest advisory", "La Grange Park Illinois", "investment banking", "Vanderbilt", "AI powered M&A", "business advisory", "neutral facilitator", "Jack Pitts"],
  authors: [{ name: "Jack Pitts, Salt Creek Advisory" }],
  creator: "Salt Creek Advisory",
  publisher: "Salt Creek Advisory",
  metadataBase: new URL('https://saltcreekadvisory.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://saltcreekadvisory.com',
    siteName: 'Salt Creek Advisory',
    title: 'Salt Creek Advisory - AI-Powered M&A with Personal Touch',
    description: 'Combining investment banking expertise with AI technology for optimized M&A outcomes. Serving business owners and PE firms with integrity and Midwest values.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Salt Creek Advisory - M&A and Succession Planning',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Salt Creek Advisory - AI-Powered M&A Advisory',
    description: 'Investment banking expertise meets AI technology. Honest guidance for business succession.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Salt Creek Advisory",
    "description": "M&A advisory combining investment banking expertise with AI technology for succession planning and business exits",
    "url": "https://saltcreekadvisory.com",
    "logo": "https://saltcreekadvisory.com/logo.png",
    "image": "https://saltcreekadvisory.com/og-image.png",
    "founder": {
      "@type": "Person",
      "name": "Jack Pitts",
      "alumniOf": {
        "@type": "CollegeOrUniversity",
        "name": "Vanderbilt University"
      },
      "jobTitle": "Founder",
      "url": "https://www.linkedin.com/in/jack-pitts/"
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "La Grange Park",
      "addressRegion": "IL",
      "addressCountry": "US"
    },
    "email": "jack@saltcreekadvisory.com",
    "areaServed": "United States",
    "serviceType": ["M&A Advisory", "Succession Planning", "Exit Advisory", "Business Facilitation", "Private Equity Connections"],
    "knowsAbout": ["Investment Banking", "Private Equity", "Mergers and Acquisitions", "Business Valuation", "AI Technology in M&A"],
    "slogan": "Honest guidance. Midwest roots. A trusted path to what's next.",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "M&A Advisory Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Succession Planning",
            "description": "Strategic guidance for business owners exploring succession and exit options"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Transaction Facilitation",
            "description": "Neutral facilitation of M&A transactions with integrity"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "PE Introductions",
            "description": "Thoughtful connections between business owners and private equity firms"
          }
        }
      ]
    }
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className={`${oldStandardTT.variable} ${karla.variable} antialiased`}
      >
        <Navigation />
        {children}
      </body>
    </html>
  );
}
