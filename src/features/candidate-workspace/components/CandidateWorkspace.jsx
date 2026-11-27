import PropTypes from "prop-types";
import { useCandidateWorkspace } from "../hooks/useCandidateWorkspace";
import { CandidateHeader } from "./CandidateHeader";
import { CandidateOverview } from "./CandidateOverview";
import { ContactInformation } from "./ContactInformation";
import { ApplicationAnswers } from "./ApplicationAnswers";
import { MissingInformation } from "./MissingInformation";
import { CandidateActions } from "./CandidateActions";
import { LoadingState, ErrorMessage, EmptyState } from "@/components/feedback";
import { UserCheck } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { fadeIn, reducedMotion } from "@/utils/motionVariants";

export function CandidateWorkspace({
  candidateId,
  selectedGoal,
  onClose,
}) {
  const shouldReduceMotion = useReducedMotion();
  const motionProps = shouldReduceMotion ? reducedMotion : fadeIn;

  const {
    candidate,
    error,
    missingInformation,
    refresh,
    isLoading,
    isFailed,
  } = useCandidateWorkspace(candidateId);

  if (!candidateId) {
    return (
      <div className="h-full flex items-center justify-center p-8">
        <EmptyState
          title="Select a candidate"
          description="Choose a candidate from the queue to view full application details and responses."
          icon={UserCheck}
          className="max-w-xs border-0 bg-transparent"
        />
      </div>
    );
  }

  // Loading skeleton
  if (isLoading) {
    return (
      <div className="w-full p-6" role="status" aria-label="Loading candidate profile">
        <LoadingState variant="skeleton" title="Loading candidate application details">
          <div className="space-y-4">
            <div className="h-20 bg-muted/60 rounded-lg" />
            <div className="h-24 bg-muted/40 rounded-lg" />
            <div className="h-48 bg-muted/40 rounded-lg" />
            <div className="h-32 bg-muted/40 rounded-lg" />
          </div>
        </LoadingState>
      </div>
    );
  }

  // Error state with retry
  if (isFailed) {
    return (
      <div className="w-full p-6 max-w-lg mx-auto">
        <ErrorMessage
          title="Unable to load candidate details"
          message={error || "A temporary issue occurred while loading this candidate's application details."}
          context="The candidate queue and current evaluation session remain intact."
          onRetry={refresh}
          retryLabel="Retry Loading Details"
        />
      </div>
    );
  }

  if (!candidate) return null;

  const isIncompleteGoal = selectedGoal?.id === "goal_review_incomplete";
  const isInterviewGoal = selectedGoal?.id === "goal_prepare_interview";
  const isTimelineGoal =
    selectedGoal?.id === "goal_review_oldest" ||
    selectedGoal?.id === "goal_review_new" ||
    selectedGoal?.id === "goal_review_awaiting";

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={candidateId}
        className="w-full flex flex-col h-full bg-background"
        role="region"
        aria-label={`Candidate workspace for ${candidate.name}`}
        {...motionProps}
      >
        {/* Fixed/Sticky Top Header */}
        <CandidateHeader candidate={candidate} onClose={onClose} />

        {/* Scrollable details sections following universal hierarchy */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {/* Missing information (highlighted when incomplete applications goal is active) */}
          <MissingInformation
            missingInformation={missingInformation}
            isHighlightGoal={isIncompleteGoal}
          />

          {/* Application Overview (highlighted for timeline/freshness review goals) */}
          <CandidateOverview
            candidate={candidate}
            isHighlightGoal={isTimelineGoal}
          />

          {/* Contact Information */}
          <ContactInformation email={candidate.email} phone={candidate.phone} />

          {/* Application Answers (highlighted for interview preparation goals) */}
          <ApplicationAnswers
            formAnswers={candidate.form_answers}
            isHighlightGoal={isInterviewGoal}
          />

          {/* Candidate Stage Transition Actions */}
          <CandidateActions candidate={candidate} currentStage={candidate.stage} />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

CandidateWorkspace.propTypes = {
  candidateId: PropTypes.string,
  selectedGoal: PropTypes.object,
  onClose: PropTypes.func,
};

export default CandidateWorkspace;
