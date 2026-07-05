import React from "react";
import { IntlProvider } from "react-intl";
import { useLanguage } from "@/hooks/useLanguage";
import { messages } from "@/i18n/index";

export function IntlWrapper({ children }: { children: React.ReactNode }) {
  const { locale } = useLanguage();
  
  return (
    <IntlProvider locale={locale} messages={messages[locale]}>
      {children}
    </IntlProvider>
  );
}