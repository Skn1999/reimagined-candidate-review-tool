import { useEffect } from "react";
import PropTypes from "prop-types";
import { Button } from "@/components/ui";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";

export function CandidateNavigator({
  currentIndex,
  totalCandidates,
  hasNext,
  hasPrevious,
  onNext,
  onPrevious,
  onComplete,
}) {
  // Keyboard navigation shortcuts: ArrowLeft/ArrowRight or J/K
  useEffect(() => {
    function handleKeyDown(e) {
      if (
        e.target.tagName === "INPUT" ||
        e.target.tagName === "TEXTAREA" ||
        e.target.isContentEditable
      ) {
        return;
      }

      if (e.key === "ArrowRight" || e.key === "j" || e.key === "J") {
        if (hasNext) onNext();
        else if (onComplete) onComplete();
      } else if (e.key === "ArrowLeft" || e.key === "k" || e.key === "K") {
        if (hasPrevious) onPrevious();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [hasNext, hasPrevious, onNext, onPrevious, onComplete]);

  const currentNumber = totalCandidates > 0 ? currentIndex + 1 : 0;

  return (
    <div
      className="p-3 border-t border-border bg-card/90 backdrop-blur flex items-center justify-between gap-4"
      role="navigation"
      aria-label="Candidate review navigation"
    >
      <Button
        variant="outline"
        size="sm"
        disabled={!hasPrevious}
        onClick={onPrevious}
        className="h-8 text-xs gap-1"
        aria-label="Previous candidate"
      >
        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
        <span className="hidden sm:inline">Previous</span>
      </Button>

      <div className="flex flex-col items-center">
        <span className="text-xs font-semibold text-foreground">
          Candidate {currentNumber} of {totalCandidates}
        </span>
        <span className="text-[10px] text-muted-foreground hidden sm:inline">
          Use ← / → keys or buttons to navigate
        </span>
      </div>

      {hasNext ? (
        <Button
          variant="default"
          size="sm"
          onClick={onNext}
          className="h-8 text-xs gap-1"
          aria-label="Next candidate"
        >
          <span>Next Candidate</span>
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </Button>
      ) : (
        <Button
          variant="default"
          size="sm"
          onClick={onComplete || onNext}
          className="h-8 text-xs gap-1 bg-primary text-primary-foreground"
          aria-label="Complete review session"
        >
          <Check className="w-4 h-4" aria-hidden="true" />
          <span>Complete Session</span>
        </Button>
      )}
    </div>
  );
}

CandidateNavigator.propTypes = {
  currentIndex: PropTypes.number.isRequired,
  totalCandidates: PropTypes.number.isRequired,
  hasNext: PropTypes.bool.isRequired,
  hasPrevious: PropTypes.bool.isRequired,
  onNext: PropTypes.func.isRequired,
  onPrevious: PropTypes.func.isRequired,
  onComplete: PropTypes.func,
};

export default CandidateNavigator;
