import PropTypes from "prop-types";
import {
  Button,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui";
import { SORT_OPTIONS } from "../queueConstants";
import { ArrowLeft, ArrowDownUp, RefreshCw } from "lucide-react";

export function QueueHeader({
  goal,
  count,
  sorting,
  onSortChange,
  onChangeGoal,
  onRefresh,
  isLoading = false,
  compact = false,
}) {
  if (compact) {
    return (
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="text-xs font-semibold text-foreground truncate">
            {goal?.title || "Candidates"}
          </span>
          <span className="text-[11px] text-muted-foreground shrink-0">
            ({count})
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {/* Sorting Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="h-7 text-[11px] px-2 gap-1 text-muted-foreground hover:text-foreground"
                aria-label={`Sort candidates: currently ${sorting?.label}`}
              >
                <ArrowDownUp className="w-3 h-3" aria-hidden="true" />
                <span className="font-medium text-foreground">{sorting?.label ? "Sort" : "Sort"}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <DropdownMenuLabel className="text-xs text-muted-foreground">
                Ordering Criteria
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {SORT_OPTIONS.map((opt) => (
                <DropdownMenuItem
                  key={opt.id}
                  onClick={() => onSortChange && onSortChange(opt)}
                  className="text-xs flex items-center justify-between"
                >
                  <span>{opt.label}</span>
                  {sorting?.id === opt.id && (
                    <span className="text-primary font-bold">✓</span>
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Refresh queue */}
          {onRefresh && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onRefresh}
              disabled={isLoading}
              className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
              aria-label="Refresh candidate queue"
            >
              <RefreshCw className={`w-3 h-3 ${isLoading ? "animate-spin" : ""}`} aria-hidden="true" />
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2 pb-3 border-b border-border">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            {onChangeGoal && (
              <Button
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0 mr-0.5 text-muted-foreground hover:text-foreground"
                onClick={onChangeGoal}
                aria-label="Back to Goal Selection"
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
            )}
            <h2 className="text-lg font-semibold tracking-tight text-foreground leading-none">
              {goal?.title || "Candidate Queue"}
            </h2>
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
              {count} {count === 1 ? "candidate" : "candidates"}
            </span>
          </div>
          {goal?.description && (
            <p className="text-xs text-muted-foreground pl-0.5">
              {goal.description}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Sorting Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="h-8 text-xs gap-1.5"
                aria-label={`Sort candidates: currently ${sorting?.label}`}
              >
                <ArrowDownUp className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
                <span className="hidden sm:inline text-muted-foreground">Sort:</span>
                <span className="font-medium text-foreground">{sorting?.label || "Sort"}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel className="text-xs text-muted-foreground">
                Ordering Criteria
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {SORT_OPTIONS.map((opt) => (
                <DropdownMenuItem
                  key={opt.id}
                  onClick={() => onSortChange && onSortChange(opt)}
                  className="text-xs flex items-center justify-between"
                >
                  <span>{opt.label}</span>
                  {sorting?.id === opt.id && (
                    <span className="text-primary font-bold">✓</span>
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Refresh queue */}
          {onRefresh && (
            <Button
              variant="outline"
              size="sm"
              onClick={onRefresh}
              disabled={isLoading}
              className="h-8 w-8 p-0"
              aria-label="Refresh candidate queue"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} aria-hidden="true" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

QueueHeader.propTypes = {
  goal: PropTypes.shape({
    id: PropTypes.string,
    title: PropTypes.string,
    description: PropTypes.string,
    criteria: PropTypes.string,
  }),
  count: PropTypes.number.isRequired,
  sorting: PropTypes.shape({
    id: PropTypes.string,
    label: PropTypes.string,
  }),
  onSortChange: PropTypes.func,
  onChangeGoal: PropTypes.func,
  onRefresh: PropTypes.func,
  isLoading: PropTypes.bool,
  compact: PropTypes.bool,
};

export default QueueHeader;
