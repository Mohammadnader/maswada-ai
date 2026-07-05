import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "@/app/App";
import { ClerkProvider } from "@clerk/react";
import LanguageProvider from "./contexts/LanguageProvider";
import { IntlWrapper } from "./components/common/IntlWrapper";

const clerkPublishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!clerkPublishableKey) {
  throw new Error("VITE_CLERK_PUBLISHABLE_KEY is not set");
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ClerkProvider publishableKey={clerkPublishableKey}>
      <LanguageProvider>
        <IntlWrapper>
          <App />
        </IntlWrapper>
      </LanguageProvider>
    </ClerkProvider>
  </StrictMode>
);