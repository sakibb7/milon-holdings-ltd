"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { useLanguage } from "@/context/LanguageContext";
import { CompanyData } from "@/data/projects";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: { label: string; href: string }[];
  companies: CompanyData[];
}

export default function MobileMenu({ isOpen, onClose, links, companies }: MobileMenuProps) {
  const { t, getAlternateLocalePath, localePath } = useLanguage();
  const [expandedProjects, setExpandedProjects] = useState(false);
  const [expandedCompany, setExpandedCompany] = useState<string | null>(null);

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
          <nav className="flex flex-col gap-1 flex-1 overflow-y-auto pr-2 pb-4">
            {links.map((link, index) => {
              if (link.label === t.nav.projects) {
                return (
                  <div
                    key={link.href}
                    className="border-b border-border/50"
                    style={{
                      opacity: isOpen ? 1 : 0,
                      transform: isOpen ? "translateX(0)" : "translateX(20px)",
                      transition: `opacity 0.4s ease ${index * 0.05 + 0.2}s, transform 0.4s ease ${index * 0.05 + 0.2}s`,
                    }}
                  >
                    <button
                      onClick={() => setExpandedProjects(!expandedProjects)}
                      className="w-full text-left text-2xl font-heading font-semibold text-foreground py-3 transition-colors duration-300 hover:text-secondary flex justify-between items-center"
                    >
                      {link.label}
                      <svg
                        className={`w-5 h-5 transition-transform duration-300 ${expandedProjects ? "rotate-180" : ""}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    
                    {/* Companies List */}
                    {expandedProjects && (
                      <div className="flex flex-col gap-1 pl-4 pb-2">
                        {companies.map(company => (
                          <div key={company.id} className="flex flex-col">
                            <button
                              onClick={() => {
                                if (company.projects.length > 0) {
                                  setExpandedCompany(expandedCompany === company.id ? null : company.id);
                                } else {
                                  onClose();
                                  window.location.href = localePath(`/projects#${company.id}`);
                                }
                              }}
                              className="w-full text-left text-lg font-heading font-medium text-foreground py-2 transition-colors hover:text-secondary flex justify-between items-center"
                            >
                              <span className="truncate pr-2">{company.name}</span>
                              {company.projects.length > 0 && (
                                <svg
                                  className={`w-4 h-4 text-foreground-muted transition-transform duration-300 flex-shrink-0 ${expandedCompany === company.id ? "rotate-180" : ""}`}
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                              )}
                            </button>
                            
                            {/* Projects List */}
                            {company.projects.length > 0 && expandedCompany === company.id && (
                              <div className="flex flex-col gap-1 pl-4 pb-1 border-l-2 border-primary/20 ml-1">
                                {company.projects.map(project => (
                                  <Link
                                    key={project.id}
                                    href={localePath(`/project/${project.id}`)}
                                    onClick={onClose}
                                    className="text-base text-foreground-muted py-1.5 transition-colors hover:text-primary truncate"
                                  >
                                    {project.name}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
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
              );
            })}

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
