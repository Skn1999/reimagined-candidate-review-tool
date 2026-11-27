import PropTypes from "prop-types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui";
import { formatApplicationDate } from "../candidateUtils";
import { FileText, Calendar } from "lucide-react";
import { cn } from "@/utils/cn";

export function CandidateOverview({ candidate, isHighlightGoal = false }) {
  if (!candidate) return null;

  return (
    <Card
      className={cn(
        "border bg-card transition-all",
        isHighlightGoal
          ? "border-primary/40 bg-card ring-1 ring-primary/30 shadow-xs"
          : "border-border"
      )}
    >
      <CardHeader className="pb-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText
              className={cn("w-4 h-4", isHighlightGoal ? "text-primary" : "text-muted-foreground")}
              aria-hidden="true"
            />
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Application Overview
            </CardTitle>
          </div>
          {isHighlightGoal && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-primary/10 text-primary border border-primary/20">
              <Calendar className="w-3 h-3" aria-hidden="true" />
              Timeline Focus
            </span>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-2.5 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-md bg-muted/40 border border-border/50">
          <div>
            <span className="text-muted-foreground block text-[11px]">Workflow Stage</span>
            <span className="font-semibold text-foreground capitalize">
              {candidate.stage?.replace("_", " ") || "Applied"}
            </span>
          </div>
          <div>
            <span className="text-muted-foreground block text-[11px]">Application Date</span>
            <span className="font-semibold text-foreground">
              {formatApplicationDate(candidate.applied_at)}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

CandidateOverview.propTypes = {
  candidate: PropTypes.shape({
    stage: PropTypes.string,
    applied_at: PropTypes.string,
  }),
  isHighlightGoal: PropTypes.bool,
};

export default CandidateOverview;
