import PropTypes from "prop-types";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/utils/cn";

const STAGES = [
  { id: "applied", label: "Applied", description: "Initial application" },
  { id: "in_review", label: "In Review", description: "Active evaluation" },
  { id: "interview", label: "Interview", description: "Interview rounds" },
  { id: "offer", label: "Offer", description: "Offer & closing" },
];

export function StageSelector({
  currentStage,
  onSelectStage,
  disabled = false,
}) {
  return (
    <div className="space-y-2" role="group" aria-label="Candidate workflow stage actions">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Candidate Stage Pipeline
        </span>
        <span className="text-[11px] text-muted-foreground">
          Click any stage to transition candidate
        </span>
      </div>

      {/* All 4 stages in one horizontal line */}
      <div className="grid grid-cols-4 gap-2">
        {STAGES.map((stage) => {
          const isCurrent = currentStage === stage.id;
          return (
            <button
              key={stage.id}
              type="button"
              disabled={disabled || isCurrent}
              onClick={() => onSelectStage(stage.id)}
              className={cn(
                "group flex flex-col justify-between p-2.5 rounded-lg border text-left transition-all duration-150 relative min-h-[64px]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 ring-offset-background",
                isCurrent
                  ? "bg-primary/10 border-primary ring-1 ring-primary/40 shadow-xs cursor-default"
                  : "bg-card hover:bg-muted/50 border-border hover:border-primary/40 text-muted-foreground hover:text-foreground cursor-pointer shadow-xs",
                disabled && !isCurrent && "opacity-50 cursor-not-allowed"
              )}
              aria-pressed={isCurrent}
              aria-current={isCurrent ? "step" : undefined}
              aria-label={
                isCurrent
                  ? `Current stage: ${stage.label}`
                  : `Move candidate to ${stage.label} stage`
              }
            >
              <div className="flex items-center justify-between w-full gap-1">
                <span
                  className={cn(
                    "text-xs font-semibold truncate",
                    isCurrent ? "text-primary" : "text-foreground"
                  )}
                >
                  {stage.label}
                </span>
                {isCurrent ? (
                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold bg-primary text-primary-foreground shrink-0 uppercase tracking-wider">
                    <Check className="w-2.5 h-2.5" aria-hidden="true" />
                    Current
                  </span>
                ) : (
                  <ArrowRight
                    className="w-3 h-3 text-muted-foreground group-hover:text-primary transition-colors shrink-0"
                    aria-hidden="true"
                  />
                )}
              </div>

              <p
                className={cn(
                  "text-[10px] leading-tight mt-1 line-clamp-1",
                  isCurrent ? "text-primary/80 font-medium" : "text-muted-foreground"
                )}
              >
                {isCurrent ? "Active state" : stage.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

StageSelector.propTypes = {
  currentStage: PropTypes.string,
  onSelectStage: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};

export default StageSelector;
