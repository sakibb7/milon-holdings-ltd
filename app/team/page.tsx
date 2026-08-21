
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageBanner from "@/components/ui/PageBanner";
import type { Metadata } from "next";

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

export default function TeamPage() {
  return (
    <>
      <Header />
      <main>
        <PageBanner
          title="Our Team"
          subtitle="The dedicated professionals driving Milon Holdings forward."
          backgroundImage="/images/about.png"
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Team" }]}
        />

        <TeamSection />
      </main>
      <Footer />
    </>
  );
}
