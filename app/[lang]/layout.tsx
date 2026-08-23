import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import { i18n, type Locale } from "@/i18n";
import { getDictionary } from "@/lib/getDictionary";
import { DictionaryProvider } from "@/context/LanguageContext";
import WhatsAppButton from "@/components/WhatsAppButton";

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

export async function generateStaticParams() {
  return i18n.locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const isEN = lang === "en";

  return {
    title: isEN
      ? "Milon Holdings Ltd. | Property, Land & Hotel Investment Opportunities"
      : "মিলন হোল্ডিংস লি. | প্রপার্টি, ল্যান্ড ও হোটেল বিনিয়োগ",
    description: isEN
      ? "Explore property, land-share, and hotel-share investment opportunities with Milon Holdings Ltd. Premium real estate investments in strategic locations across Bangladesh."
      : "মিলন হোল্ডিংস লি.-র সাথে প্রপার্টি, ল্যান্ড-শেয়ার এবং হোটেল-শেয়ার বিনিয়োগের সুযোগ অন্বেষণ করুন। বাংলাদেশের কৌশলগত অবস্থানে প্রিমিয়াম রিয়েল এস্টেট বিনিয়োগ।",
    keywords: isEN
      ? [
          "Milon Holdings",
          "real estate investment",
          "land share",
          "hotel share",
          "property investment",
          "Bangladesh",
          "premium property",
        ]
      : [
          "মিলন হোল্ডিংস",
          "রিয়েল এস্টেট বিনিয়োগ",
          "ল্যান্ড শেয়ার",
          "হোটেল শেয়ার",
          "প্রপার্টি বিনিয়োগ",
          "বাংলাদেশ",
        ],
    openGraph: {
      title: isEN
        ? "Milon Holdings Ltd. | Property, Land & Hotel Investment Opportunities"
        : "মিলন হোল্ডিংস লি. | প্রপার্টি, ল্যান্ড ও হোটেল বিনিয়োগ",
      description: isEN
        ? "Explore property, land-share, and hotel-share investment opportunities with Milon Holdings Ltd."
        : "মিলন হোল্ডিংস লি.-র সাথে বিনিয়োগের সুযোগ অন্বেষণ করুন।",
      type: "website",
      locale: isEN ? "en_US" : "bn_BD",
      siteName: isEN ? "Milon Holdings Ltd." : "মিলন হোল্ডিংস লি.",
    },
    alternates: {
      canonical: isEN ? "https://milonholdings.com" : "https://milonholdings.com/bn",
      languages: {
        en: "https://milonholdings.com",
        bn: "https://milonholdings.com/bn",
      },
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;

  // Validate locale
  if (!i18n.locales.includes(lang as Locale)) {
    notFound();
  }

  const dictionary = await getDictionary(lang as Locale);

  return (
    <html lang={lang} className={`${cormorant.variable} ${inter.variable}`}>
      <head>
        <link rel="alternate" hrefLang="en" href="https://milonholdings.com" />
        <link rel="alternate" hrefLang="bn" href="https://milonholdings.com/bn" />
        <link rel="alternate" hrefLang="x-default" href="https://milonholdings.com" />
      </head>
      <body>
        <DictionaryProvider dictionary={dictionary} lang={lang as Locale}>
          {children}
          <WhatsAppButton />
        </DictionaryProvider>
      </body>
    </html>
  );
}
