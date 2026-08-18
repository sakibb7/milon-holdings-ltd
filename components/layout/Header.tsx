"use client";

import { useState, useEffect } from "react";
import Button from "@/components/ui/Button";
import MobileMenu from "./MobileMenu";

import { useLanguage } from "@/context/LanguageContext";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t, language, toggleLanguage } = useLanguage();

  const navLinks = [
    { label: t.nav.home, href: "#home" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
            className="flex items-center justify-between h-20"
            aria-label="Main navigation"
          >
            {/* Logo */}
            <a
              href="#home"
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
            </a>

            {/* Desktop Navigation */}
            <div className={`hidden lg:flex items-center gap-8  ${scrolled ? "" : "bg-[#1E293B] py-4 px-12 rounded-full"}`}>
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-body font-bold tracking-wide transition-colors duration-300 hover:text-[#D4AF37] ${scrolled ? "text-[#1E293B]" : "text-white drop-shadow-md"
                    }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Desktop CTA & Language Toggle */}
            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={toggleLanguage}
                className={`px-3 py-1.5 text-sm font-medium rounded-sm border transition-colors ${scrolled
                  ? "border-[#1E293B] text-[#1E293B] hover:bg-[#F8F9FA]"
                  : "border-white/50 text-white hover:bg-white/20 backdrop-blur-sm"
                  }`}
              >
                {language === "en" ? "BN" : "EN"}
              </button>
              {/* <Button
                href="#contact"
                variant={scrolled ? "primary" : "outline"}
                className={
                  scrolled
                    ? "!bg-[#1E293B] !text-white hover:!bg-[#334155]"
                    : "!border-white/50 !text-white hover:!bg-white/20 backdrop-blur-sm"
                }
              >
                {t.nav.advisor}
              </Button> */}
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
