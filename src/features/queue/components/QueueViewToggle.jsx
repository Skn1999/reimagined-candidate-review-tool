import PropTypes from "prop-types";
import { Button } from "@/components/ui";
import { LayoutGrid, List } from "lucide-react";

export function QueueViewToggle({ viewMode = "cards", onViewModeChange }) {
  return (
    <div
      className="flex items-center rounded-md border border-border bg-muted/30 p-0.5"
      role="group"
      aria-label="Queue display view mode"
    >
      <Button
        variant={viewMode === "cards" ? "default" : "ghost"}
        size="sm"
        className="h-7 px-2 text-xs gap-1"
        onClick={() => onViewModeChange && onViewModeChange("cards")}
        aria-pressed={viewMode === "cards"}
        aria-label="Cards view"
      >
        <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Cards</span>
      </Button>

      <Button
        variant={viewMode === "list" ? "default" : "ghost"}
        size="sm"
        className="h-7 px-2 text-xs gap-1"
        onClick={() => onViewModeChange && onViewModeChange("list")}
        aria-pressed={viewMode === "list"}
        aria-label="List view"
      >
        <List className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">List</span>
      </Button>
    </div>
  );
}

QueueViewToggle.propTypes = {
  viewMode: PropTypes.oneOf(["cards", "list"]),
  onViewModeChange: PropTypes.func,
};

export default QueueViewToggle;
