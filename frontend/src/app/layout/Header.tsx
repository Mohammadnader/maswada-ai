import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { FormattedMessage } from "react-intl";
import { UserButton } from "@clerk/react";
import { Globe2 } from "lucide-react";

export function Header() {
  const { isRTL, toggleLangugage } = useLanguage();

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="mx-auto w-full max-w-6xl px-4 pt-4 sm:px-6 lg:px-8">
        <div className="glass-card flex items-center justify-between gap-4 rounded-2xl px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-sm font-semibold tracking-wide">
              <FormattedMessage id="title" />
            </Link>
            <span className="hidden text-xs text-muted-foreground sm:inline">
              <FormattedMessage id="app.description" />
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Language toggle — shows target language name */}
            <Button
              onClick={toggleLangugage}
              variant="outline"
              className="flex items-center gap-1.5 text-xs font-medium h-8 px-3 rounded-lg"
              aria-label={isRTL ? "Switch to English" : "التبديل إلى العربية"}
            >
              <Globe2 className="h-3.5 w-3.5 text-muted-foreground" />
              <span>{isRTL ? "English" : "العربية"}</span>
            </Button>
            <UserButton />
          </div>
        </div>
      </div>
    </header>
  );
}