import PropTypes from "prop-types";
import { Loader2, CheckCircle2, AlertCircle, RefreshCw } from "lucide-react";
import { cn } from "@/utils/cn";

export function InlineStatus({
  status = "idle",
  loadingText = "Saving...",
  successText = "Saved",
  errorText = "Unable to save",
  onRetry,
  className = "",
}) {
  if (status === "idle") return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn("inline-flex items-center gap-1.5 text-xs", className)}
    >
      {status === "loading" && (
        <>
          <Loader2 className="w-3.5 h-3.5 animate-spin text-primary shrink-0" aria-hidden="true" />
          <span className="text-muted-foreground">{loadingText}</span>
        </>
      )}

      {status === "succeeded" && (
        <>
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
          <span className="text-emerald-700 dark:text-emerald-300 font-medium">{successText}</span>
        </>
      )}

      {status === "failed" && (
        <>
          <AlertCircle className="w-3.5 h-3.5 text-destructive shrink-0" aria-hidden="true" />
          <span className="text-destructive font-medium">{errorText}</span>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="ml-1 inline-flex items-center gap-0.5 text-[11px] underline underline-offset-2 text-destructive hover:opacity-80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-destructive rounded"
              aria-label="Retry action"
            >
              <RefreshCw className="w-2.5 h-2.5" aria-hidden="true" />
              <span>Retry</span>
            </button>
          )}
        </>
      )}
    </div>
  );
}

InlineStatus.propTypes = {
  status: PropTypes.oneOf(["idle", "loading", "succeeded", "failed"]).isRequired,
  loadingText: PropTypes.string,
  successText: PropTypes.string,
  errorText: PropTypes.string,
  onRetry: PropTypes.func,
  className: PropTypes.string,
};

export default InlineStatus;
