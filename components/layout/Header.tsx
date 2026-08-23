"use client";

import { useState } from "react";
import Link from "next/link";
import MobileMenu from "./MobileMenu";

import { useLanguage } from "@/context/LanguageContext";
import Image from "next/image";
import fav from "@/public/fav.png"

export default function Header() {
  const [scrolled] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t, localePath, getAlternateLocalePath } = useLanguage();

  const navLinks = [
    { label: t.nav.home, href: localePath("/") },
    { label: t.nav.about, href: localePath("/about-us") },
    { label: t.nav.projects, href: localePath("/projects") },
    { label: t.nav.contact, href: localePath("/contact") },
  ];

  // useEffect(() => {
  //   const handleScroll = () => {
  //     setScrolled(window.scrollY > 50);
  //   };

  //   window.addEventListener("scroll", handleScroll, { passive: true });
  //   return () => window.removeEventListener("scroll", handleScroll);
  // }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent border-b border-transparent"
          }`}
      >
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <nav
            className="flex items-center justify-between py-3 sm:py-5"
            aria-label="Main navigation"
          >
            {/* Logo */}
            {/* <Link
              href="/"
              className={`font-heading text-xl sm:text-2xl font-bold tracking-wider transition-colors duration-300 ${scrolled ? "text-[#1E293B]" : "text-[#1E293B]"
                }`}
            >
              MILON{" "}
              <span
                className={`font-light transition-colors duration-300 ${scrolled ? "text-[#64748B]" : "text-[#64748B]"
                  }`}
              >
                HOLDINGS
              </span>
            </Link> */}
            <div className="flex items-center gap-3">
              <Link href={localePath("/")} className="flex items-center gap-2 justify-start">
                <Image src={fav} alt="Logo" className="w-8" />
                <span

                  className={`font-heading text-xl pt-1 sm:text-2xl font-bold tracking-wider transition-colors duration-300 ${scrolled ? "text-[#1E293B]" : "text-[#1E293B]"
                    }`}
                >
                  MILON{" "}
                  <span
                    className={`font-light transition-colors duration-300 ${scrolled ? "text-[#64748B]" : "text-[#64748B]"
                      }`}
                  >
                    HOLDINGS
                  </span>
                </span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className={`hidden lg:flex items-center gap-8  ${scrolled ? "" : "bg-[#1E293B] px-12 rounded-full"}`}>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-body font-medium tracking-wide transition-colors duration-300 hover:text-[#D4AF37] ${scrolled ? "text-[#1E293B]" : "text-white drop-shadow-md"
                    }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop CTA & Language Toggle */}
            <div className="hidden lg:flex items-center gap-4">
              <Link
                href={getAlternateLocalePath()}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors ${scrolled
                  ? "border-[#1E293B] text-[#1E293B] hover:bg-[#F8F9FA]"
                  : "border-white/50 text-white hover:bg-white/20 backdrop-blur-sm"
                  }`}
              >
                {t.nav.languageToggle}
              </Link>
              <a
                href="tel:+8801339338386"
                className={`px-4 py-1.5 text-sm font-medium rounded-sm transition-colors flex items-center gap-2 ${scrolled
                  ? "bg-[#1E293B] text-white hover:bg-[#334155]"
                  : "bg-white/10 text-white border border-white/50 hover:bg-white/20 backdrop-blur-sm"
                  }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.273-3.973-6.869-6.869l1.293-.97c.362-.271.527-.733.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                {t.nav.callUs}
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className={`lg:hidden p-2 transition-colors duration-300 ${scrolled ? "text-[#1E293B]" : "text-[#1E293B]"
                }`}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            </button>
          </nav>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={navLinks}
      />
    </>
  );
}
