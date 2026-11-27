import PropTypes from "prop-types";
import { useAttentionMap } from "../hooks/useAttentionMap";
import { WorkflowStateCard } from "./WorkflowStateCard";
import { Button, Card, CardHeader, CardContent } from "@/components/ui";
import { ErrorMessage, EmptyState } from "@/components/feedback";
import { ATTENTION_MAP_MESSAGES } from "../attentionMapConstants";
import { RefreshCw, Briefcase, MapPin, CheckCircle2, Loader2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { staggerContainer, staggerItem, reducedMotion } from "@/utils/motionVariants";

export function AttentionMap({ onSelectGoal }) {
  const shouldReduceMotion = useReducedMotion();
  const {
    workflowStates,
    error,
    job,
    totalCandidates,
    selectedStageId,
    refresh,
    selectStage,
    isLoading,
    isFailed,
  } = useAttentionMap();

  return (
    <div className="w-full space-y-6">
      {/* Recruiter Workflow Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border">
        <div className="space-y-1.5">
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
            Choose what you would like to work on.
          </h1>
          <p className="text-xs text-muted-foreground max-w-xl leading-relaxed">
            Review candidate workloads across workflow stages. Select any area below to view operational observations and choose a review activity.
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground pt-1">
            {job && (
              <>
                <span className="flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="font-medium text-foreground">{job.title}</span>
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{job.location}</span>
                </span>
              </>
            )}
            <span>
              Total Applications: <strong className="font-semibold text-foreground">{totalCandidates}</strong>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={refresh}
            disabled={isLoading}
            className="h-8 gap-1.5 text-xs"
            aria-label="Refresh attention map workload data"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} aria-hidden="true" />
            <span>Refresh Workload</span>
          </Button>
        </div>
      </div>

      {/* Loading state — card-shaped skeletons with circular loader */}
      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" role="status" aria-label="Loading attention map workload">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="border border-border bg-card">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-muted animate-pulse" />
                      <div className="h-4 bg-muted rounded w-28 animate-pulse" />
                    </div>
                    <div className="h-3 bg-muted/60 rounded w-48 animate-pulse" />
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="h-5 w-24 bg-muted rounded-full animate-pulse" />
                    <Loader2 className="w-4 h-4 animate-spin text-muted-foreground/50" aria-hidden="true" />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="pt-2 border-t border-border/40 flex items-center justify-between">
                  <div className="h-3 bg-muted/40 rounded w-44 animate-pulse" />
                  <div className="h-3 bg-muted/40 rounded w-14 animate-pulse" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Error state */}
      {isFailed && (
        <ErrorMessage
          title={ATTENTION_MAP_MESSAGES.errorTitle}
          message={error || ATTENTION_MAP_MESSAGES.errorDescription}
          onRetry={refresh}
          retryLabel="Retry Loading Workload"
        />
      )}

      {/* Workflow States Grid */}
      {!isLoading && !isFailed && workflowStates.length > 0 && (
        <div className="space-y-4">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
            variants={shouldReduceMotion ? undefined : staggerContainer}
            initial="initial"
            animate="animate"
          >
            {workflowStates.map((state) => (
              <motion.div key={state.id} variants={shouldReduceMotion ? reducedMotion : staggerItem}>
                <WorkflowStateCard
                  workflowState={state}
                  isSelected={selectedStageId === state.id}
                  onSelect={(id) => {
                    // Accordion behavior: toggle if same stage clicked, else expand new stage
                    if (selectedStageId === id) {
                      selectStage(null);
                    } else {
                      selectStage(id);
                    }
                  }}
                  onSelectGoal={onSelectGoal}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      )}

      {/* Calm empty state */}
      {!isLoading && !isFailed && totalCandidates === 0 && (
        <EmptyState
          title={ATTENTION_MAP_MESSAGES.emptyTitle}
          description={ATTENTION_MAP_MESSAGES.emptyDescription}
          icon={CheckCircle2}
        />
      )}
    </div>
  );
}

AttentionMap.propTypes = {
  onSelectGoal: PropTypes.func,
};

export default AttentionMap;
