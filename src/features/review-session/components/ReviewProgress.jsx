import PropTypes from "prop-types";

export function ReviewProgress({ currentIndex, totalCandidates, reviewedCount = 0 }) {
  const currentNumber = totalCandidates > 0 ? currentIndex + 1 : 0;
  const progressPercent = totalCandidates > 0 ? Math.round((currentNumber / totalCandidates) * 100) : 0;

  return (
    <div className="space-y-1" role="region" aria-label="Review session progress">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          Candidate <strong className="font-semibold text-foreground">{currentNumber}</strong> of{" "}
          <strong className="font-semibold text-foreground">{totalCandidates}</strong>
        </span>
        {reviewedCount > 0 && (
          <span className="text-[11px]">
            {reviewedCount} marked as reviewed
          </span>
        )}
      </div>

      <div
        className="w-full h-1.5 rounded-full bg-muted overflow-hidden"
        role="progressbar"
        aria-valuenow={currentNumber}
        aria-valuemin={0}
        aria-valuemax={totalCandidates}
        aria-label={`Progress: Candidate ${currentNumber} of ${totalCandidates}`}
      >
        <div
          className="h-full bg-primary transition-all duration-300 rounded-full"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
}

ReviewProgress.propTypes = {
  currentIndex: PropTypes.number.isRequired,
  totalCandidates: PropTypes.number.isRequired,
  reviewedCount: PropTypes.number,
};

export default ReviewProgress;
