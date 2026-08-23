"use client";

import Link from "next/link";
import Container from "@/components/ui/Container";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t, localePath } = useLanguage();

  const footerLinks = {
    [t.footer.titles.company]: [
      { label: t.footer.links.aboutUs, href: localePath("/about-us") },
      { label: t.footer.links.team, href: localePath("/team") },
      { label: t.footer.links.projects, href: localePath("/projects") },
      { label: t.footer.links.careers, href: localePath("/contact") },
      { label: t.footer.links.contact, href: localePath("/contact") },
    ],
    [t.footer.titles.opportunities]: [
      { label: t.footer.links.properties, href: localePath("/projects") },
      { label: t.footer.links.landShares, href: localePath("/projects") },
      { label: t.footer.links.hotelShares, href: localePath("/projects") },
    ],
    [t.footer.titles.resources]: [
      { label: t.footer.links.projectUpdates, href: localePath("/projects") },
      { label: t.footer.links.faq, href: localePath("/#faq") },
      { label: t.footer.links.news, href: localePath("/about-us") },
      { label: t.footer.links.investmentGuide, href: localePath("/contact") },
    ],
    [t.footer.titles.legal]: [
      { label: t.footer.links.privacyPolicy, href: "#" },
      { label: t.footer.links.termsConditions, href: "#" },
      { label: t.footer.links.disclaimer, href: "#" },
    ],
  };

  return (
    <footer className="bg-primary-dark text-white/80" id="footer">
      {/* Gold accent line */}
      <div className="h-[2px] bg-secondary/40" />

      <Container>
        <div className="py-16 lg:py-20">
          {/* Main grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
            {/* Brand column */}
            <div className="lg:col-span-1">
              <h3 className="font-heading text-2xl font-bold text-white tracking-wider mb-4">
                MILON{" "}
                <span className="font-light text-white/70">HOLDINGS</span>
              </h3>
              <p className="text-sm leading-relaxed text-white/50 mb-6">
                {t.footer.description}
              </p>
              {/* Social links */}
              <div className="flex gap-4">
                <a href="https://www.facebook.com/milonholdingsltd" className="text-white/40 hover:text-secondary transition-colors duration-300" aria-label="Facebook">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="#" className="text-white/40 hover:text-secondary transition-colors duration-300" aria-label="LinkedIn">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="#" className="text-white/40 hover:text-secondary transition-colors duration-300" aria-label="Instagram">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-xs font-body font-semibold uppercase tracking-[0.15em] text-secondary mb-5">
                  {title}
                </h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith("#") ? (
                        <a
                          href={link.href}
                          className="text-sm text-white/50 hover:text-white transition-colors duration-300"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-sm text-white/50 hover:text-white transition-colors duration-300"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact info */}
          <div className="mt-12 pt-8 border-t border-white/10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm text-white/40">
              <div>
                <span className="text-white/60 block mb-1">{t.footer.contactInfo.phone}</span>
                +880 1339-338386
              </div>
              <div>
                <span className="text-white/60 block mb-1">{t.footer.contactInfo.whatsapp}</span>
                +880 1339-338386
              </div>
              <div>
                <span className="text-white/60 block mb-1">{t.footer.contactInfo.email}</span>
                info@milonholdings.com
              </div>
              <div>
                <span className="text-white/60 block mb-1">{t.footer.contactInfo.office}</span>
                {t.footer.contactInfo.officeAddress}
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-white/30">
              {t.footer.copyright}
            </p>
            <p className="text-xs text-white/20">
              {t.footer.tagline}
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
