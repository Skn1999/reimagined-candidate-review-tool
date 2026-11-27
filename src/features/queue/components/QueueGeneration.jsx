import PropTypes from "prop-types";
import { Button } from "@/components/ui";
import { LoadingState, ErrorMessage, EmptyState } from "@/components/feedback";
import { QUEUE_MESSAGES } from "../queueConstants";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export function QueueGeneration({
  goal,
  status,
  error,
  onRetry,
  onBackToGoals,
  children,
}) {
  // Loading state
  if (status === "loading") {
    return (
      <div className="w-full max-w-lg mx-auto py-12" role="status" aria-label="Loading candidate queue">
        <LoadingState
          variant="full"
          title={QUEUE_MESSAGES.loading}
          description={`Building structured review queue for: ${goal?.title || "selected goal"}`}
        >
          <div className="w-full mt-4 p-3 rounded-lg bg-card border border-border text-left text-xs space-y-1.5 shadow-xs">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Criteria:</span>
              <span className="font-medium text-foreground">{goal?.criteria}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Ordering:</span>
              <span className="font-medium text-foreground">{goal?.defaultSort?.label}</span>
            </div>
          </div>
        </LoadingState>
      </div>
    );
  }

  // Error state
  if (status === "failed") {
    return (
      <div className="w-full max-w-lg mx-auto py-8">
        <ErrorMessage
          title={QUEUE_MESSAGES.errorTitle}
          message={error || QUEUE_MESSAGES.errorDescription}
          context={`Attempted Goal: ${goal?.title || "Review"} (${goal?.criteria || "Criteria"})`}
          onRetry={onRetry}
          retryLabel="Retry Queue Generation"
        >
          {onBackToGoals && (
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-muted-foreground hover:text-foreground"
              onClick={onBackToGoals}
            >
              <ArrowLeft className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
              <span>Back to Goals</span>
            </Button>
          )}
        </ErrorMessage>
      </div>
    );
  }

  // Empty queue
  if (status === "succeeded" && (!children || children.length === 0)) {
    return (
      <div className="w-full max-w-md mx-auto py-10">
        <EmptyState
          title={QUEUE_MESSAGES.emptyTitle}
          description={QUEUE_MESSAGES.emptyDescription}
          icon={CheckCircle2}
          action={
            onBackToGoals && (
              <Button
                variant="outline"
                size="sm"
                className="text-xs"
                onClick={onBackToGoals}
              >
                Choose Another Review Goal
              </Button>
            )
          }
        />
      </div>
    );
  }

  return <>{children}</>;
}

QueueGeneration.propTypes = {
  goal: PropTypes.object,
  status: PropTypes.string.isRequired,
  error: PropTypes.string,
  onRetry: PropTypes.func,
  onBackToGoals: PropTypes.func,
  children: PropTypes.node,
};

export default QueueGeneration;

