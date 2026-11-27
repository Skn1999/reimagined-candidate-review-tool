import PropTypes from "prop-types";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui";
import { ExpandedAttentionCard } from "./ExpandedAttentionCard";
import { Layers, ChevronDown } from "lucide-react";
import { cn } from "@/utils/cn";
import { AnimatePresence } from "framer-motion";

/**
 * WorkflowStateCard
 * Renders an Attention Map workflow area card supporting neutral scanning,
 * subtle hover feedback, and an expanded state revealing intent-driven goals.
 */
export function WorkflowStateCard({
  workflowState,
  isSelected = false,
  onSelect,
  onSelectGoal,
}) {
  const { id, label, description, count, observations = [], actions = [] } = workflowState;

  return (
    <Card
      onClick={() => onSelect && onSelect(id)}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && onSelect) {
          e.preventDefault();
          onSelect(id);
        }
      }}
      role="button"
      tabIndex={0}
      aria-expanded={isSelected}
      aria-controls={`stage-content-${id}`}
      aria-label={`${label} workflow stage with ${count} candidate${count === 1 ? "" : "s"}. ${
        isSelected ? "Expanded" : "Click to view review activities"
      }`}
      className={cn(
        "transition-all duration-150 border bg-card cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background text-left",
        isSelected
          ? "border-primary ring-1 ring-primary/40 shadow-sm bg-card"
          : "border-border hover:border-border/80 hover:bg-muted/30 hover:shadow-xs"
      )}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Layers
                className={cn(
                  "w-4 h-4 transition-colors",
                  isSelected ? "text-primary" : "text-muted-foreground"
                )}
                aria-hidden="true"
              />
              <CardTitle className="text-base font-medium text-foreground tracking-tight">
                {label}
              </CardTitle>
            </div>
            {description && (
              <CardDescription className="text-xs text-muted-foreground">
                {description}
              </CardDescription>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span
              className={cn(
                "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tabular-nums",
                isSelected
                  ? "bg-primary text-primary-foreground"
                  : count > 0
                  ? "bg-secondary text-secondary-foreground"
                  : "bg-muted text-muted-foreground"
              )}
              aria-label={`${count} candidate${count === 1 ? "" : "s"} in ${label}`}
            >
              {count} {count === 1 ? "candidate" : "candidates"}
            </span>
            <ChevronDown
              className={cn(
                "w-4 h-4 text-muted-foreground transition-transform duration-200",
                isSelected && "rotate-180 text-primary"
              )}
              aria-hidden="true"
            />
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0 space-y-3">
        {/* Expanded goals & observations - Visible only when selected */}
        <AnimatePresence>
          {isSelected && (
            <div id={`stage-content-${id}`}>
              <ExpandedAttentionCard
                stageId={id}
                observations={observations}
                actions={actions}
                onSelectGoal={onSelectGoal}
              />
            </div>
          )}
        </AnimatePresence>

        {/* Collapsed state scan hint */}
        {!isSelected && (
          <div className="pt-2 border-t border-border/40 text-[11px] text-muted-foreground flex items-center justify-between">
            <span>Select to view available review activities</span>
            <span className="font-medium text-primary text-xs">Select →</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

WorkflowStateCard.propTypes = {
  workflowState: PropTypes.shape({
    id: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    description: PropTypes.string,
    count: PropTypes.number.isRequired,
    observations: PropTypes.arrayOf(PropTypes.string),
    actions: PropTypes.arrayOf(PropTypes.object),
  }).isRequired,
  isSelected: PropTypes.bool,
  onSelect: PropTypes.func,
  onSelectGoal: PropTypes.func,
};

export default WorkflowStateCard;
