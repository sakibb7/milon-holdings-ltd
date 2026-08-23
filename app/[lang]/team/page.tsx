
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageBanner from "@/components/ui/PageBanner";
import type { Metadata } from "next";
import { i18n } from "@/i18n";

export const metadata: Metadata = {
  title: "Our Team | Milon Holdings Ltd.",
  description:
    "Meet the dedicated professionals behind Milon Holdings Ltd. Our team is committed to delivering exceptional real estate and hospitality investment opportunities.",
  openGraph: {
    title: "Our Team | Milon Holdings Ltd.",
    description:
      "Meet the dedicated professionals behind Milon Holdings Ltd. Our team is committed to delivering exceptional real estate.",
  },
};

import TeamSection from "@/components/about/TeamSection";

export default async function TeamPage({ params }: PageProps<"/[lang]/team">) {
  const { lang } = await params;
  const lp = (path: string) => lang === i18n.defaultLocale ? path : `/${lang}${path}`;

  return (
    <>
      <Header />
      <main>
        <PageBanner
          title="Our Team"
          subtitle="The dedicated professionals driving Milon Holdings forward."
          backgroundImage="/images/about.png"
          breadcrumbs={[{ label: "Home", href: lp("/") }, { label: "Our Team" }]}
        />

        <TeamSection />
      </main>
      <Footer />
    </>
  );
}
