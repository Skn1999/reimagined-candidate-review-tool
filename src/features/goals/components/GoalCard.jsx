import PropTypes from "prop-types";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Button,
} from "@/components/ui";
import { Target, ArrowRight, Filter, ArrowDownUp } from "lucide-react";
import { cn } from "@/utils/cn";

export function GoalCard({ goal, isSelected = false, onSelect }) {
  const { title, description, criteria, defaultSort, workflowPurpose } = goal;

  return (
    <Card
      className={cn(
        "flex flex-col justify-between border bg-card transition-all text-left",
        isSelected
          ? "border-primary ring-1 ring-primary/40 shadow-sm"
          : "border-border hover:border-border/80"
      )}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-secondary flex items-center justify-center shrink-0">
              <Target className="w-4 h-4 text-foreground" aria-hidden="true" />
            </div>
            <CardTitle className="text-sm font-semibold text-foreground leading-snug">
              {title}
            </CardTitle>
          </div>
          {workflowPurpose && (
            <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-muted text-muted-foreground shrink-0">
              {workflowPurpose}
            </span>
          )}
        </div>
        <CardDescription className="text-xs text-muted-foreground pt-1.5 leading-relaxed">
          {description}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-2 py-0">
        <div className="p-2 rounded bg-muted/40 border border-border/40 space-y-1 text-xs">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Filter className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span className="font-medium text-foreground">Criteria:</span>
            <span className="truncate">{criteria}</span>
          </div>
          {defaultSort && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <ArrowDownUp className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span className="font-medium text-foreground">Sorted by:</span>
              <span className="truncate">{defaultSort.label}</span>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="pt-3">
        <Button
          variant={isSelected ? "default" : "outline"}
          size="sm"
          className="w-full text-xs h-8 gap-1.5 justify-center"
          onClick={() => onSelect && onSelect(goal)}
          aria-label={`Select goal: ${title}`}
        >
          <span>{isSelected ? "Selected Goal" : "Select Review Goal"}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Button>
      </CardFooter>
    </Card>
  );
}

GoalCard.propTypes = {
  goal: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    criteria: PropTypes.string.isRequired,
    defaultSort: PropTypes.shape({
      label: PropTypes.string.isRequired,
    }),
    workflowPurpose: PropTypes.string,
  }).isRequired,
  isSelected: PropTypes.bool,
  onSelect: PropTypes.func,
};

export default GoalCard;
