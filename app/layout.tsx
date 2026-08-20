import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Milon Holdings Ltd. | Property, Land & Hotel Investment Opportunities",
  description:
    "Explore property, land-share, and hotel-share investment opportunities with Milon Holdings Ltd. Premium real estate investments in strategic locations across Bangladesh.",
  keywords: [
    "Milon Holdings",
    "real estate investment",
    "land share",
    "hotel share",
    "property investment",
    "Bangladesh",
    "premium property",
  ],
  openGraph: {
    title: "Milon Holdings Ltd. | Property, Land & Hotel Investment Opportunities",
    description:
      "Explore property, land-share, and hotel-share investment opportunities with Milon Holdings Ltd.",
    type: "website",
    locale: "en_US",
    siteName: "Milon Holdings Ltd.",
  },
};

import { LanguageProvider } from "@/context/LanguageContext";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <LanguageProvider>
          {children}
          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
