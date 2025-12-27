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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${oldStandardTT.variable} ${karla.variable} antialiased`}
      >
        <Navigation />
        {children}
      </body>
    </html>
  );
}
