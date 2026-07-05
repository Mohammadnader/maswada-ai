import type { AutoSaveStatus } from "@/types";
import { CircleAlert, Loader2, CheckCircle2 } from "lucide-react";
import { useIntl } from "react-intl";

function AutoSaveIndicator({ status }: { status: AutoSaveStatus }) {
  const intl = useIntl();

  switch (status) {
    case "saving":
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-orange-600 dark:text-orange-400 select-none h-5 alignment-baseline">
          <Loader2 className="h-3.5 w-3.5 animate-spin text-orange-500" />
          <span>{intl.formatMessage({ id: "autosave.saving" })}</span>
        </span>
      );
    case "saved":
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground select-none h-5 alignment-baseline">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
          <span>{intl.formatMessage({ id: "autosave.saved" })}</span>
        </span>
      );
    case "unsaved":
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground select-none h-5 alignment-baseline">
          <CircleAlert className="h-3.5 w-3.5 text-amber-500" />
          <span>{intl.formatMessage({ id: "autosave.unsaved" })}</span>
        </span>
      );
    case "initial":
      return null;
    default:
      return null;
  }
}

export default AutoSaveIndicator;