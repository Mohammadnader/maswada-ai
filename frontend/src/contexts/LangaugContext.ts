import type { Locale } from "@/i18n";
import { createContext } from "react";

interface LanguageContextType {
  locale: Locale;
  setlocale: (locale: Locale) => void;
  isRTL: boolean;
  toggleLangugage: () => void;
}

export const langugeContext = createContext<LanguageContextType | undefined>(undefined);