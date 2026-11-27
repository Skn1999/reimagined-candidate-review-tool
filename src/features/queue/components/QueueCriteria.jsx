import PropTypes from "prop-types";
import { Filter, ArrowDownUp } from "lucide-react";

export function QueueCriteria({ criteria, sorting, count }) {
  return (
    <div
      className="flex flex-wrap items-center gap-x-4 gap-y-1.5 p-2.5 rounded-md bg-muted/40 border border-border/60 text-xs"
      role="region"
      aria-label="Queue criteria and ordering"
    >
      <div className="flex items-center gap-1.5 font-medium text-foreground">
        <span className="inline-block w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
        <span>{count} candidate{count === 1 ? "" : "s"}</span>
      </div>

      <div className="h-3 w-px bg-border hidden sm:block" />

      <div className="flex items-center gap-1.5 text-muted-foreground">
        <Filter className="w-3.5 h-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
        <span>Criteria:</span>
        <span className="font-medium text-foreground">{criteria || "All candidates in stage"}</span>
      </div>

      <div className="h-3 w-px bg-border hidden sm:block" />

      {sorting && (
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <ArrowDownUp className="w-3.5 h-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
          <span>Ordering:</span>
          <span className="font-medium text-foreground">{sorting.label}</span>
        </div>
      )}
    </div>
  );
}

QueueCriteria.propTypes = {
  criteria: PropTypes.string,
  sorting: PropTypes.shape({
    label: PropTypes.string,
  }),
  count: PropTypes.number.isRequired,
};

export default QueueCriteria;
