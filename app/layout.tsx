import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import { AppProvider } from "@/lib/AppContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SattuGo - Desi Power. Modern Life.",
  description: "Ditch the chemical whey and artificial shakes. Fuel your modern life with SattuGo: Premium, ready-to-drink roasted chana protein from Bihar, India. 100% natural energy with 25g pure protein.",
  openGraph: {
    title: "SattuGo - Desi Power. Modern Life.",
    description: "Premium, ready-to-drink roasted chana protein drink from Bihar. 100% natural, preservative-free, 25g plant protein.",
    url: "https://sattugo.com",
    siteName: "SattuGo",
    images: [
      {
        url: "/images/sattugo_hero_bottle.png",
        width: 1200,
        height: 1200,
        alt: "SattuGo - Ready to Drink Sattu Protein Drink",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SattuGo - Desi Power. Modern Life.",
    description: "Ditch the chemical shakes. Fuel your day with SattuGo: 25g pure chana protein, 100% natural.",
    images: ["/images/sattugo_hero_bottle.png"],
  },
  metadataBase: new URL("https://sattugo.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html 
      lang="en" 
      className={`${inter.variable} ${barlowCondensed.variable} lenis-smooth`}
    >
      <body className="bg-background text-foreground antialiased min-h-screen flex flex-col">
        <AppProvider>
          <LenisProvider>
            {children}
          </LenisProvider>
        </AppProvider>
      </body>
    </html>
  );
}
