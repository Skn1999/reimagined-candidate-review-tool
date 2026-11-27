import PropTypes from "prop-types";
import { User, Calendar, Mail, Phone } from "lucide-react";
import { cn } from "@/utils/cn";

/**
 * Format ISO application date into concise human readable text
 */
function formatApplicationDate(dateStr) {
  if (!dateStr) return "Date unknown";
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

/**
 * Maps stage IDs to clean human labels
 */
const STAGE_LABELS = {
  applied: "Applied",
  in_review: "In Review",
  interview: "Interview",
  offer: "Offer",
};

export function CandidateCard({
  candidate,
  isSelected = false,
  onSelect,
  viewMode = "cards", // "cards" | "list"
}) {
  const { id, name, email, phone, stage, applied_at } = candidate;
  const stageLabel = STAGE_LABELS[stage] || stage || "Applied";
  const dateFormatted = formatApplicationDate(applied_at);

  if (viewMode === "list") {
    return (
      <button
        type="button"
        onClick={() => onSelect && onSelect(id)}
        className={cn(
          "w-full text-left p-2.5 rounded-md border transition-all flex items-center justify-between gap-3 text-xs",
          isSelected
            ? "border-primary bg-primary/5 ring-1 ring-primary/40 text-foreground"
            : "border-border bg-card hover:bg-muted/50 hover:border-border/80 text-muted-foreground"
        )}
        aria-pressed={isSelected}
        data-selected={isSelected}
        aria-label={`Select candidate ${name}, stage ${stageLabel}`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={cn(
              "w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs font-semibold",
              isSelected
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
            )}
          >
            {name ? name.charAt(0).toUpperCase() : <User className="w-3 h-3" />}
          </div>
          <div className="min-w-0">
            <p className="font-medium text-foreground truncate text-xs">{name}</p>
            <p className="text-[11px] text-muted-foreground truncate">
              {email || "Email unavailable"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0 text-right">
          <span className="text-[11px] text-muted-foreground hidden sm:inline">
            {dateFormatted}
          </span>
          <span
            className={cn(
              "px-2 py-0.5 rounded-full text-[11px] font-medium",
              isSelected
                ? "bg-primary/10 text-primary border border-primary/20"
                : "bg-secondary text-secondary-foreground"
            )}
          >
            {stageLabel}
          </span>
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onSelect && onSelect(id)}
      className={cn(
        "w-full text-left p-3.5 rounded-lg border transition-all space-y-2.5",
        isSelected
          ? "border-primary bg-primary/5 ring-1 ring-primary/40 shadow-sm"
          : "border-border bg-card hover:bg-muted/40 hover:border-border/80"
      )}
      aria-pressed={isSelected}
      data-selected={isSelected}
      aria-label={`Select candidate ${name}, applied ${dateFormatted}, stage ${stageLabel}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div
            className={cn(
              "w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs font-semibold",
              isSelected
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground"
            )}
          >
            {name ? name.charAt(0).toUpperCase() : <User className="w-3.5 h-3.5" />}
          </div>
          <div className="min-w-0">
            <h3 className="text-xs font-semibold text-foreground truncate leading-tight">
              {name}
            </h3>
            <span className="text-[11px] text-muted-foreground">
              Candidate #{id.replace("cand_", "")}
            </span>
          </div>
        </div>

        <span
          className={cn(
            "px-2 py-0.5 rounded-full text-[11px] font-medium shrink-0",
            isSelected
              ? "bg-primary/15 text-primary border border-primary/30"
              : "bg-secondary text-secondary-foreground"
          )}
        >
          {stageLabel}
        </span>
      </div>

      <div className="space-y-1 pt-1 border-t border-border/40 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-1.5 truncate">
          <Mail className="w-3 h-3 shrink-0" aria-hidden="true" />
          <span className={email ? "text-foreground" : "text-muted-foreground/70 italic"}>
            {email || "Email unavailable"}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 truncate">
            <Phone className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span className={phone ? "text-foreground" : "text-muted-foreground/70 italic"}>
              {phone || "Phone unavailable"}
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0 text-muted-foreground">
            <Calendar className="w-3 h-3" aria-hidden="true" />
            <span>{dateFormatted}</span>
          </div>
        </div>
      </div>
    </button>
  );
}

CandidateCard.propTypes = {
  candidate: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    email: PropTypes.string,
    phone: PropTypes.string,
    stage: PropTypes.string,
    applied_at: PropTypes.string,
  }).isRequired,
  isSelected: PropTypes.bool,
  onSelect: PropTypes.func,
  viewMode: PropTypes.oneOf(["cards", "list"]),
};

export default CandidateCard;
