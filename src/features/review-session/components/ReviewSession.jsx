import PropTypes from "prop-types";
import { useReviewSession } from "../hooks/useReviewSession";
import { SessionHeader } from "./SessionHeader";
import { CandidateNavigator } from "./CandidateNavigator";
import { SessionCompletion } from "./SessionCompletion";
import { CandidateWorkspace } from "@/features/candidate-workspace";
import { CandidateQueue } from "@/features/queue";
import { SplitView } from "@/components/layout";

export function ReviewSession({
  onExitSession,
  onChooseNewGoal,
}) {
  const {
    currentIndex,
    totalCandidates,
    reviewedCount,
    goal,
    isCompleted,
    currentCandidate,
    hasNext,
    hasPrevious,
    nextCandidate,
    previousCandidate,
    selectCandidateById,
    startSession,
  } = useReviewSession();

  if (isCompleted) {
    return (
      <SessionCompletion
        goal={goal}
        totalCandidates={totalCandidates}
        onReturnToQueue={onExitSession}
        onChooseNewGoal={onChooseNewGoal}
        onRestartSession={() => startSession(goal, undefined, 0)}
      />
    );
  }

  return (
    <div className="w-full h-full flex flex-col bg-background overflow-hidden" role="region" aria-label="Candidate review session">
      {/* Streamlined Session Header */}
      <SessionHeader
        currentIndex={currentIndex}
        totalCandidates={totalCandidates}
        reviewedCount={reviewedCount}
        onExitSession={onExitSession}
      />

      {/* SplitView Workspace with scoped scrolling */}
      <div className="flex-1 min-h-0 h-full overflow-hidden">
        <SplitView
          left={
            <div className="p-3">
              <CandidateQueue
                compact={true}
                onSelectCandidate={(candId) => {
                  if (candId) {
                    selectCandidateById(candId);
                  }
                }}
                onChangeGoal={onChooseNewGoal}
              />
            </div>
          }
          right={
            <div className="h-full flex flex-col justify-between overflow-hidden">
              <div className="flex-1 min-h-0 overflow-hidden">
                <CandidateWorkspace
                  candidateId={currentCandidate?.id}
                  selectedGoal={goal}
                  onClose={onExitSession}
                />
              </div>

              {/* Bottom Navigator */}
              <CandidateNavigator
                currentIndex={currentIndex}
                totalCandidates={totalCandidates}
                hasNext={hasNext}
                hasPrevious={hasPrevious}
                onNext={nextCandidate}
                onPrevious={previousCandidate}
                onComplete={nextCandidate}
              />
            </div>
          }
        />
      </div>
    </div>
  );
}

ReviewSession.propTypes = {
  onExitSession: PropTypes.func,
  onChooseNewGoal: PropTypes.func,
};

export default ReviewSession;
