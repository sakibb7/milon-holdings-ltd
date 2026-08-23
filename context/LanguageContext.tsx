"use client";

import React, { createContext, useContext, ReactNode } from "react";
import type { Dictionary } from "../dictionaries/en";
import type { Locale } from "@/i18n";
import { usePathname } from "next/navigation";
import { i18n } from "@/i18n";

interface LanguageContextType {
  language: Locale;
  t: Dictionary;
  /** Returns the path for the alternate locale (for language switch links) */
  getAlternateLocalePath: () => string;
  /** Prepends locale prefix to a path (adds /bn for Bengali, nothing for English) */
  localePath: (path: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface DictionaryProviderProps {
  children: ReactNode;
  dictionary: Dictionary;
  lang: Locale;
}

export const DictionaryProvider = ({
  children,
  dictionary,
  lang,
}: DictionaryProviderProps) => {
  const pathname = usePathname();

  const localePath = (path: string): string => {
    if (lang === i18n.defaultLocale) {
      return path;
    }
    return `/${lang}${path}`;
  };

  const getAlternateLocalePath = (): string => {
    if (lang === i18n.defaultLocale) {
      // Currently English → switch to Bengali
      return `/bn${pathname}`;
    }
    // Currently Bengali → switch to English (remove /bn prefix)
    return pathname.replace(/^\/bn/, "") || "/";
  };

  const value: LanguageContextType = {
    language: lang,
    t: dictionary,
    getAlternateLocalePath,
    localePath,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

// Keep the same hook name for backwards compatibility
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a DictionaryProvider");
  }
  return context;
};

// Re-export for convenience
export { LanguageContext };
// Keep LanguageProvider as an alias for backwards compatibility
export const LanguageProvider = DictionaryProvider;
