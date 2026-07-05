import { useContext } from "react";
import { langugeContext } from "@/contexts/LangaugContext";

export function useLanguage() {
  const context = useContext(langugeContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}