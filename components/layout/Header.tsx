"use client";

import { useState } from "react";
import Link from "next/link";
import MobileMenu from "./MobileMenu";

import { useLanguage } from "@/context/LanguageContext";
import { getProjectsByCompany } from "@/data/projects";
import Image from "next/image";
import fav from "@/public/fav.png"

export default function Header() {
  const [scrolled] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, t, localePath, getAlternateLocalePath } = useLanguage();
  const companies = getProjectsByCompany(language as "en" | "bn");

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
            className="flex items-center justify-between py-1"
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
                <Image src={fav} alt="Logo" className="w-24 lg:w-28" />
                {/* <span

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
                </span> */}
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className={`hidden lg:flex items-center gap-8 h-full ${scrolled ? "" : "bg-[#1E293B] px-12 rounded-full"}`}>
              {navLinks.map((link) => {
                if (link.label === t.nav.projects) {
                  return (
                    <div key={link.href} className="relative group h-full flex items-center">
                      <Link
                        href={link.href}
                        className={`text-sm font-body font-medium tracking-wide transition-colors duration-300 hover:text-[#D4AF37] py-4 ${scrolled ? "text-[#1E293B]" : "text-white drop-shadow-md"
                          }`}
                      >
                        {link.label}
                      </Link>

                      {/* Companies Dropdown */}
                      <div className="absolute top-full left-0 w-72 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                        <div className="bg-white shadow-xl border border-border/50 rounded-sm overflow-visible">
                          {companies.map(company => (
                            <div
                              key={company.id}
                              className="relative group/company"
                              onMouseEnter={(e) => {
                                const rect = e.currentTarget.getBoundingClientRect();
                                const isOverflowing = rect.right + 300 > window.innerWidth;
                                const wrapper = e.currentTarget.querySelector('.nested-dropdown-wrapper');
                                const inner = e.currentTarget.querySelector('.nested-dropdown-inner');
                                const icon = e.currentTarget.querySelector('.dropdown-icon');

                                if (wrapper && inner) {
                                  if (isOverflowing) {
                                    wrapper.classList.remove('left-full');
                                    wrapper.classList.add('right-full');
                                    inner.classList.remove('ml-1');
                                    inner.classList.add('mr-1');
                                    if (icon) icon.classList.add('rotate-180');
                                  } else {
                                    wrapper.classList.remove('right-full');
                                    wrapper.classList.add('left-full');
                                    inner.classList.remove('mr-1');
                                    inner.classList.add('ml-1');
                                    if (icon) icon.classList.remove('rotate-180');
                                  }
                                }
                              }}
                            >
                              <Link href={localePath(`/projects#${company.id}`)} className="flex px-4 py-3 text-sm text-foreground hover:text-primary hover:bg-primary/5 transition-colors justify-between items-center border-b border-border/50 last:border-0">
                                <span className="truncate pr-2">{company.name}</span>
                                {company.projects.length > 0 && (
                                  <svg className="w-4 h-4 text-foreground-muted transition-transform duration-300 dropdown-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                  </svg>
                                )}
                              </Link>

                              {/* Projects Dropdown (Nested) */}
                              {company.projects.length > 0 && (
                                <div className="nested-dropdown-wrapper absolute top-0 left-full pl-0 w-72 opacity-0 invisible group-hover/company:opacity-100 group-hover/company:visible transition-all duration-300 z-50">
                                  <div className="nested-dropdown-inner bg-white shadow-xl border border-border/50 rounded-sm overflow-hidden ml-1">
                                    {company.projects.map(project => (
                                      <Link key={project.id} href={localePath(`/project/${project.id}`)} className="block px-4 py-3 text-sm text-foreground hover:text-primary hover:bg-primary/5 transition-colors border-b border-border/50 last:border-0">
                                        <span className="block truncate font-medium">{project.name}</span>
                                        <span className="block text-xs text-foreground-muted truncate mt-0.5">{project.location}</span>
                                      </Link>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-sm font-body font-medium tracking-wide transition-colors duration-300 hover:text-[#D4AF37] ${scrolled ? "text-[#1E293B]" : "text-white drop-shadow-md"
                      }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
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
        companies={companies}
      />
    </>
  );
}
