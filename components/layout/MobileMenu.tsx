"use client";

import { useEffect } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { useLanguage } from "@/context/LanguageContext";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: { label: string; href: string }[];
}

export default function MobileMenu({ isOpen, onClose, links }: MobileMenuProps) {
  const { t, getAlternateLocalePath } = useLanguage();

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-500 lg:hidden ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-full max-w-sm bg-surface shadow-2xl transition-transform duration-500 ease-out lg:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="flex flex-col h-full p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <span className="font-heading text-xl font-bold text-primary tracking-wider">
              MILON{" "}
              <span className="font-light text-primary-light">HOLDINGS</span>
            </span>
            <button
              onClick={onClose}
              className="p-2 text-foreground-muted hover:text-foreground transition-colors"
              aria-label="Close menu"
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Links */}
          <nav className="flex flex-col gap-1 flex-1">
            {links.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className="text-2xl font-heading font-semibold text-foreground py-3 border-b border-border/50 transition-colors duration-300 hover:text-secondary"
                style={{
                  opacity: isOpen ? 1 : 0,
                  transform: isOpen ? "translateX(0)" : "translateX(20px)",
                  transition: `opacity 0.4s ease ${index * 0.05 + 0.2}s, transform 0.4s ease ${index * 0.05 + 0.2}s, color 0.3s ease`,
                }}
              >
                {link.label}
              </Link>
            ))}

            {/* Language Switch */}
            <Link
              href={getAlternateLocalePath()}
              onClick={onClose}
              className="text-lg font-heading font-medium text-secondary py-3 mt-4 border border-border rounded-sm text-center transition-colors duration-300 hover:bg-secondary hover:text-white"
              style={{
                opacity: isOpen ? 1 : 0,
                transform: isOpen ? "translateX(0)" : "translateX(20px)",
                transition: `opacity 0.4s ease ${links.length * 0.05 + 0.2}s, transform 0.4s ease ${links.length * 0.05 + 0.2}s, color 0.3s ease, background-color 0.3s ease`,
              }}
            >
              {t.nav.languageToggle}
            </Link>
          </nav>

          {/* CTA */}
          <div
            className="mt-8 pt-8 border-t border-border"
            style={{
              opacity: isOpen ? 1 : 0,
              transition: `opacity 0.4s ease 0.5s`,
            }}
          >
            <Button
              href="tel:+8801339338386"
              variant="primary"
              size="large"
              className="w-full justify-center flex items-center gap-2"
              onClick={onClose}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.273-3.973-6.869-6.869l1.293-.97c.362-.271.527-.733.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              Call Us
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
