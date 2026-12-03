import type React from "react";
import type { Metadata } from "next";

import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "sonner";
// @ts-ignore: side-effect import without type declarations
import "./globals.css";

// Initialize fonts
import { Libre_Baskerville, Source_Serif_4 } from "next/font/google";

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-libre-baskerville",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Keet - Ethiopian VR Real Estate",
  description:
    "Discover your dream property in Ethiopia with immersive 360° VR tours. Buy, sell, or rent properties with VR headset support. Ethiopian Birr (ETB) pricing, trilingual interface (English, Amharic, Afan Oromo).",
  generator: "",
  keywords:
    "Keet, Ethiopian real estate, VR property tours, virtual reality, Addis Ababa properties, real estate marketplace",
  openGraph: {
    title: "Keet - Ethiopian VR Real Estate Platform",
    description:
      "Experience immersive virtual reality property tours across Ethiopia",
    type: "website",
    locale: "en_US",
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbbf24" },
    { media: "(prefers-color-scheme: dark)", color: "#fcd34d" },
  ],
  userScalable: true,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${libreBaskerville.variable} ${sourceSerif.variable}`}
    >
      <body className={`font-sans antialiased`} suppressHydrationWarning>
        {children}
        <Toaster richColors position="top-right" />
        <Analytics />
      </body>
    </html>
  );
}
