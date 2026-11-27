import PropTypes from "prop-types";
import { Button } from "@/components/ui";
import { ArrowRight } from "lucide-react";

/**
 * GoalActionList component
 * Displays available recruiter review goals connected to a specific workflow state.
 */
export function GoalActionList({ actions = [], stageId, onSelectGoal }) {
  if (!actions || actions.length === 0) {
    return (
      <p className="text-xs text-muted-foreground italic py-1">
        No specific review activities defined for this stage.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-1.5 pt-1" role="region" aria-label="Available review activities">
      {actions.map((action) => (
        <div
          key={action.id}
          className="flex items-center justify-between p-2 rounded-md bg-muted/40 hover:bg-muted/70 transition-colors border border-transparent hover:border-border"
        >
          <div className="min-w-0 pr-2">
            <p className="text-xs font-medium text-foreground leading-tight">
              {action.label}
            </p>
            {action.description && (
              <p className="text-[11px] text-muted-foreground leading-snug mt-0.5">
                {action.description}
              </p>
            )}
          </div>
          <Button
            variant="outline"
            size="sm"
            className="h-7 text-xs shrink-0 gap-1"
            onClick={(e) => {
              e.stopPropagation();
              if (onSelectGoal) {
                onSelectGoal(action.id, stageId);
              }
            }}
            aria-label={`Select ${action.label}`}
          >
            <span>Select</span>
            <ArrowRight className="w-3 h-3 text-muted-foreground" aria-hidden="true" />
          </Button>
        </div>
      ))}
    </div>
  );
}

GoalActionList.propTypes = {
  actions: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      description: PropTypes.string,
    })
  ),
  stageId: PropTypes.string,
  onSelectGoal: PropTypes.func,
};

export default GoalActionList;
