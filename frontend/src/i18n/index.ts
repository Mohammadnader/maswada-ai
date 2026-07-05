import en from "./en.json";
import ar from "./ar.json";

// تم إصلاح الاستيراد هنا ليكون كل ملف مع لغته الصحيحة
export const messages = {
  en,
  ar
};

export const defaultLocale = "en";
export const supportedLocales = ["en", "ar"];

export type Locale = keyof typeof messages;