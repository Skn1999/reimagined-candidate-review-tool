import PropTypes from "prop-types";
import { Button } from "@/components/ui";
import { CheckCircle2, AlertTriangle, RefreshCw, Loader2, X } from "lucide-react";


const STAGE_LABELS = {
  applied: "Applied",
  in_review: "In Review",
  interview: "Interview",
  offer: "Offer",
};

export function StageUpdateFeedback({
  status,
  error,
  currentStage,
  targetStage,
  onRetry,
  onDismiss,
}) {
  if (status === "idle") return null;

  const currentLabel = STAGE_LABELS[currentStage] || currentStage || "Applied";
  const targetLabel = STAGE_LABELS[targetStage] || targetStage || "Applied";

  if (status === "loading") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex items-center gap-2 p-3 rounded-md bg-muted/60 border border-border text-xs text-foreground animate-fadeIn"
      >
        <Loader2 className="w-4 h-4 text-primary animate-spin shrink-0" aria-hidden="true" />
        <span>Updating candidate stage to <strong>{targetLabel}</strong>...</span>
      </div>
    );
  }

  if (status === "succeeded") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex items-center justify-between gap-2 p-3 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-700 dark:text-emerald-300 animate-fadeIn"
      >
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
          <span>
            Candidate moved to <strong>{currentLabel}</strong> stage.
          </span>
        </div>
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            className="text-emerald-700/60 hover:text-emerald-700 dark:text-emerald-300/60 dark:hover:text-emerald-300 p-0.5 rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-emerald-500"
            aria-label="Dismiss stage update notice"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div
        role="alert"
        aria-live="assertive"
        className="flex flex-col gap-2 p-3 rounded-md bg-destructive/10 border border-destructive/20 text-xs text-destructive animate-fadeIn"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-destructive shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-0.5">
              <p className="font-semibold">Unable to update candidate stage</p>
              <p className="text-[11px] text-destructive/90 leading-relaxed">
                {error || "An unexpected error occurred."} Current stage remains <strong>{currentLabel}</strong>.
              </p>
            </div>
          </div>
          {onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              className="text-destructive/60 hover:text-destructive p-0.5 rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-destructive"
              aria-label="Dismiss stage update error"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {onRetry && (
          <div className="flex items-center gap-2 pt-1 border-t border-destructive/15">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onRetry}
              className="h-7 text-[11px] px-2.5 bg-background border-destructive/30 text-destructive hover:bg-destructive/10 gap-1.5"
            >
              <RefreshCw className="w-3 h-3" aria-hidden="true" />
              <span>Retry Stage Update</span>
            </Button>
          </div>
        )}
      </div>
    );
  }

  return null;
}

StageUpdateFeedback.propTypes = {
  status: PropTypes.oneOf(["idle", "loading", "succeeded", "failed"]).isRequired,
  error: PropTypes.string,
  currentStage: PropTypes.string,
  targetStage: PropTypes.string,
  onRetry: PropTypes.func,
  onDismiss: PropTypes.func,
};

export default StageUpdateFeedback;
