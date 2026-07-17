"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { getTranslations } from "@/i18n";
import type { Language } from "@/i18n/types";

const STORAGE_KEY = "portfolio-language";

const LanguageContext = createContext<{
  language: Language;
  changeLanguage: (language: Language) => void;
  t: ReturnType<typeof getTranslations>;
} | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    const savedLanguage = localStorage.getItem(STORAGE_KEY) as Language | null;

    if (savedLanguage === "en" || savedLanguage === "es") {
      setLanguage(savedLanguage);
      return;
    }

    const browserLanguage = navigator.language.startsWith("es") ? "es" : "en";
    setLanguage(browserLanguage);
  }, []);

  function changeLanguage(newLanguage: Language) {
    setLanguage(newLanguage);
    localStorage.setItem(STORAGE_KEY, newLanguage);
  }

  return (
    <LanguageContext.Provider
      value={{
        language,
        changeLanguage,
        t: getTranslations(language),
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}