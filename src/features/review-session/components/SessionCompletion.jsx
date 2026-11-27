import PropTypes from "prop-types";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Button } from "@/components/ui";
import { SESSION_MESSAGES } from "../reviewSessionConstants";
import { CheckCircle2, RotateCcw, ArrowLeft, Target } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { scaleIn, reducedMotion } from "@/utils/motionVariants";

export function SessionCompletion({
  goal,
  totalCandidates,
  onReturnToQueue,
  onChooseNewGoal,
  onRestartSession,
}) {
  const shouldReduceMotion = useReducedMotion();
  const motionProps = shouldReduceMotion ? reducedMotion : scaleIn;

  return (
    <motion.div className="w-full max-w-lg mx-auto py-12 px-4" role="status" aria-label="Review session completed" {...motionProps}>
      <Card className="border border-border bg-card shadow-sm text-center">
        <CardHeader className="space-y-3 pb-4">
          <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
          </div>
          <CardTitle className="text-lg font-semibold text-foreground">
            {SESSION_MESSAGES.completionTitle}
          </CardTitle>
          <CardDescription className="text-xs text-muted-foreground max-w-sm mx-auto">
            {SESSION_MESSAGES.completionSubtitle}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-5 pt-0">
          <div className="p-3 rounded-lg bg-muted/40 border border-border/50 text-xs space-y-1">
            <p className="font-medium text-foreground">
              Review Activity: <span className="font-normal text-muted-foreground">{goal?.title}</span>
            </p>
            <p className="text-muted-foreground">
              Total candidates inspected: <strong className="text-foreground">{totalCandidates}</strong>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 pt-2">
            {onReturnToQueue && (
              <Button
                variant="outline"
                size="sm"
                className="w-full sm:w-auto text-xs gap-1.5"
                onClick={onReturnToQueue}
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{SESSION_MESSAGES.completionActionQueue}</span>
              </Button>
            )}

            {onChooseNewGoal && (
              <Button
                size="sm"
                className="w-full sm:w-auto text-xs gap-1.5"
                onClick={onChooseNewGoal}
              >
                <Target className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{SESSION_MESSAGES.completionActionGoals}</span>
              </Button>
            )}

            {onRestartSession && (
              <Button
                variant="ghost"
                size="sm"
                className="w-full sm:w-auto text-xs text-muted-foreground gap-1"
                onClick={onRestartSession}
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Review Again</span>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

SessionCompletion.propTypes = {
  goal: PropTypes.shape({
    title: PropTypes.string,
  }),
  totalCandidates: PropTypes.number.isRequired,
  onReturnToQueue: PropTypes.func,
  onChooseNewGoal: PropTypes.func,
  onRestartSession: PropTypes.func,
};

export default SessionCompletion;
