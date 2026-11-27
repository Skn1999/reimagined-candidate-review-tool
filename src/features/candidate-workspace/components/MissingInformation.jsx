import PropTypes from "prop-types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui";
import { Info } from "lucide-react";
import { cn } from "@/utils/cn";

export function MissingInformation({ missingInformation = [], isHighlightGoal = false }) {
  // Only render the section when missing data exists
  if (!missingInformation || missingInformation.length === 0) {
    return null;
  }

  return (
    <Card
      className={cn(
        "border bg-card transition-all",
        isHighlightGoal
          ? "border-amber-500/40 bg-amber-500/5 ring-1 ring-amber-500/30"
          : "border-border"
      )}
    >
      <CardHeader className="pb-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Missing Information Overview
            </CardTitle>
          </div>
          {isHighlightGoal && (
            <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-amber-500/15 text-amber-600 dark:text-amber-400">
              Focus Area
            </span>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-2.5 text-xs">
        <ul className="space-y-2" aria-label="List of missing fields">
          {missingInformation.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2 p-2.5 rounded-md bg-muted/40 border border-border/50"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/60 mt-1.5 shrink-0" />
              <div className="min-w-0">
                <p className="font-medium text-foreground leading-snug">{item.label}</p>
                <p className="text-[11px] text-muted-foreground leading-normal">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

MissingInformation.propTypes = {
  missingInformation: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      description: PropTypes.string,
    })
  ),
  isHighlightGoal: PropTypes.bool,
};

export default MissingInformation;
