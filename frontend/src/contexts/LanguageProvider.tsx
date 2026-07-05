import React, { useState, useEffect } from "react";
import { langugeContext } from "./LangaugContext";
import { defaultLocale, type Locale } from "@/i18n";

const STORAGE_KEY = "maswada_lang";

function getInitialLocale(): Locale {
  try {
    const stored = localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (stored === "en" || stored === "ar") return stored;
  } catch {
    // localStorage unavailable (SSR / private mode edge cases)
  }
  return defaultLocale;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setlocale] = useState<Locale>(getInitialLocale);
  const isRTL = locale === "ar";

  const toggleLangugage = () => {
    const next: Locale = locale === "en" ? "ar" : "en";
    setlocale(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore write errors
    }
  };

  const setLocaleWithPersist = (newLocale: Locale) => {
    setlocale(newLocale);
    try {
      localStorage.setItem(STORAGE_KEY, newLocale);
    } catch {
      // ignore write errors
    }
  };

  useEffect(() => {
    document.dir = isRTL ? "rtl" : "ltr";
    document.documentElement.lang = locale;
  }, [locale, isRTL]);

  return (
    <langugeContext.Provider
      value={{ locale, setlocale: setLocaleWithPersist, isRTL, toggleLangugage }}
    >
      {children}
    </langugeContext.Provider>
  );
}

export default LanguageProvider;