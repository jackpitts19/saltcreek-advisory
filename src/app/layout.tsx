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
  description: "Honest guidance. Midwest roots. A trusted path to what's next. Succession planning and exit advisory services for business owners.",
  keywords: ["succession planning", "exit advisory", "M&A facilitation", "business succession", "private equity", "business sale", "Midwest advisory", "La Grange Park Illinois"],
  authors: [{ name: "Salt Creek Advisory" }],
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
    title: 'Salt Creek Advisory - Succession Planning & Exit Advisory',
    description: 'Honest guidance. Midwest roots. A trusted path to what\'s next. Succession planning and exit advisory services for business owners.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Salt Creek Advisory',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Salt Creek Advisory - Succession Planning & Exit Advisory',
    description: 'Honest guidance. Midwest roots. A trusted path to what\'s next.',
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
    "description": "Succession planning and exit advisory services for business owners",
    "url": "https://saltcreekadvisory.com",
    "logo": "https://saltcreekadvisory.com/logo.png",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "La Grange Park",
      "addressRegion": "IL",
      "addressCountry": "US"
    },
    "email": "jack@saltcreekadvisory.com",
    "areaServed": "United States",
    "serviceType": ["M&A Advisory", "Succession Planning", "Exit Advisory", "Business Facilitation"]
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
