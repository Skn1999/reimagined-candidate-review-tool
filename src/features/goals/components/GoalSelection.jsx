import { useEffect } from "react";
import PropTypes from "prop-types";
import { useGoals } from "../hooks/useGoals";
import { useQueue } from "@/features/queue/hooks/useQueue";
import { GoalCard } from "./GoalCard";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Button,
} from "@/components/ui";
import { EmptyState, ErrorMessage } from "@/components/feedback";
import { Target, ArrowLeft, ArrowRight, Loader2, Info, Filter, CheckCircle2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { staggerContainer, staggerItem, reducedMotion } from "@/utils/motionVariants";

export function GoalSelection({ onProceedToQueue, onBackToAttentionMap }) {
  const shouldReduceMotion = useReducedMotion();
  const {
    filteredGoals,
    selectedGoal,
    status: goalStatus,
    filterStage,
    selectGoal,
    clearGoal,
    setFilterStage,
    clearFilterStage,
  } = useGoals();

  const {
    generateQueue,
    status: queueStatus,
    error: queueError,
    candidates,
    total,
  } = useQueue();

  const isPreparing = queueStatus === "loading";
  const isQueueReady = queueStatus === "succeeded" && selectedGoal;
  const isQueueFailed = queueStatus === "failed";

  // If a goal is selected but queue generation hasn't started, trigger it
  useEffect(() => {
    if (selectedGoal && queueStatus === "idle") {
      generateQueue(selectedGoal);
    }
  }, [selectedGoal, queueStatus, generateQueue]);

  const STAGES = [
    { id: "all", label: "All Workflows" },
    { id: "applied", label: "Applied" },
    { id: "in_review", label: "In Review" },
    { id: "interview", label: "Interview" },
    { id: "offer", label: "Offer" },
  ];

  // Controlled Queue Preparation state
  if (selectedGoal && (goalStatus === "transitioning" || isPreparing || isQueueReady || isQueueFailed)) {
    return (
      <div className="w-full max-w-xl mx-auto space-y-6 py-6" role="status" aria-label="Review queue preparation">
        <Card className="border border-border bg-card shadow-sm">
          <CardHeader className="space-y-2 text-center pb-4">
            <div className="mx-auto w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              {isPreparing ? (
                <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
              ) : isQueueReady ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-500" aria-hidden="true" />
              ) : (
                <Target className="w-5 h-5" aria-hidden="true" />
              )}
            </div>
            <CardTitle className="text-lg font-semibold text-foreground">
              {isPreparing
                ? "Preparing Your Review Queue..."
                : isQueueReady
                ? "Review Queue Ready"
                : "Queue Preparation"}
            </CardTitle>
            <CardDescription className="text-xs text-muted-foreground">
              {isPreparing
                ? "Finding and organizing candidates matching your selected review intent."
                : isQueueReady
                ? `Found ${total} candidate${total === 1 ? "" : "s"} matching your criteria.`
                : "Review the criteria for your structured queue."}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4 text-xs">
            {isQueueFailed && (
              <ErrorMessage
                variant="card"
                title="Failed to prepare queue"
                message={queueError || "A temporary issue occurred while loading candidates for this goal."}
                onRetry={() => generateQueue(selectedGoal)}
                retryLabel="Retry Queue Preparation"
              />
            )}

            <div className="p-3.5 rounded-md bg-muted/50 border border-border/60 space-y-2">
              <div className="flex items-center justify-between border-b border-border/40 pb-2">
                <span className="text-muted-foreground">Selected Goal:</span>
                <span className="font-semibold text-foreground">{selectedGoal.title}</span>
              </div>
              <div className="flex items-center justify-between border-b border-border/40 pb-2">
                <span className="text-muted-foreground">Finding Candidates Where:</span>
                <span className="font-medium text-foreground">{selectedGoal.criteria}</span>
              </div>
              <div className="flex items-center justify-between border-b border-border/40 pb-2">
                <span className="text-muted-foreground">Default Ordering:</span>
                <span className="font-medium text-foreground">{selectedGoal.defaultSort?.label}</span>
              </div>
              {isQueueReady && (
                <div className="flex items-center justify-between pt-0.5 text-emerald-700 dark:text-emerald-300">
                  <span className="font-medium">Candidates Prepared:</span>
                  <span className="font-bold">{candidates.length} candidates</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-muted-foreground hover:text-foreground"
                onClick={() => {
                  clearGoal();
                }}
                disabled={isPreparing}
              >
                <ArrowLeft className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
                <span>Change Goal</span>
              </Button>

              <Button
                size="sm"
                className="text-xs gap-1.5"
                disabled={isPreparing || isQueueFailed}
                onClick={() => {
                  if (onProceedToQueue) {
                    onProceedToQueue(selectedGoal);
                  }
                }}
                aria-label={isPreparing ? "Preparing review queue, please wait" : "Open review queue"}
              >
                {isPreparing && <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />}
                <span>{isPreparing ? "Preparing Queue..." : "Open Queue"}</span>
                {!isPreparing && <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            {onBackToAttentionMap && (
              <Button
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0 mr-1 text-muted-foreground hover:text-foreground"
                onClick={onBackToAttentionMap}
                aria-label="Back to Attention Map"
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
            )}
            <h1 className="text-xl font-semibold tracking-tight text-foreground">
              Select Review Goal
            </h1>
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
              Review Intent
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            Choose what type of review activity you want to perform. The system will build a transparent queue based on your intent.
          </p>
        </div>

        {/* Stage Filter Pills */}
        <div className="flex items-center gap-1.5 flex-wrap" role="group" aria-label="Filter goals by workflow stage">
          <Filter className="w-3.5 h-3.5 text-muted-foreground mr-1" aria-hidden="true" />
          {STAGES.map((s) => {
            const isCurrent = s.id === "all" ? !filterStage : filterStage === s.id;
            return (
              <Button
                key={s.id}
                variant={isCurrent ? "default" : "outline"}
                size="sm"
                className="h-7 text-xs px-2.5"
                onClick={() => (s.id === "all" ? clearFilterStage() : setFilterStage(s.id))}
                aria-pressed={isCurrent}
              >
                {s.label}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Goals Grid */}
      {filteredGoals.length > 0 ? (
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial="initial"
          animate="animate"
        >
          {filteredGoals.map((goal) => (
            <motion.div key={goal.id} variants={shouldReduceMotion ? reducedMotion : staggerItem}>
              <GoalCard
                goal={goal}
                isSelected={selectedGoal?.id === goal.id}
                onSelect={async (g) => {
                  selectGoal(g);
                  await generateQueue(g);
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <EmptyState
          title="No Goals Found"
          description="No review activities match the selected stage filter."
          icon={Target}
          action={
            <Button
              variant="outline"
              size="sm"
              className="text-xs"
              onClick={clearFilterStage}
            >
              Clear Filter
            </Button>
          }
        />
      )}

      {/* Non-judgemental helper note */}
      <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/40 border border-border/40 text-xs text-muted-foreground">
        <Info className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
        <span>
          Goals define operational criteria and default ordering. They do not rank or score candidates.
        </span>
      </div>
    </div>
  );
}

GoalSelection.propTypes = {
  onProceedToQueue: PropTypes.func,
  onBackToAttentionMap: PropTypes.func,
};

export default GoalSelection;
