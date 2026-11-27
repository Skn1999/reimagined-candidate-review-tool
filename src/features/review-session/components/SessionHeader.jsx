import PropTypes from "prop-types";
import { ReviewProgress } from "./ReviewProgress";
import { Button } from "@/components/ui";
import { ArrowLeft } from "lucide-react";

export function SessionHeader({
  currentIndex,
  totalCandidates,
  reviewedCount,
  onExitSession,
}) {
  return (
    <div className="px-4 py-2.5 border-b border-border bg-card/80 backdrop-blur flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5">
        {onExitSession && (
          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
            onClick={onExitSession}
            aria-label="Exit review session to queue"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
        )}

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-foreground tracking-tight">
            Review Session
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
        </div>
      </div>

      <div className="w-full sm:w-60">
        <ReviewProgress
          currentIndex={currentIndex}
          totalCandidates={totalCandidates}
          reviewedCount={reviewedCount}
        />
      </div>
    </div>
  );
}

SessionHeader.propTypes = {
  currentIndex: PropTypes.number.isRequired,
  totalCandidates: PropTypes.number.isRequired,
  reviewedCount: PropTypes.number,
  onExitSession: PropTypes.func,
};

export default SessionHeader;
