import PropTypes from "prop-types";
import { formatApplicationDate } from "../candidateUtils";
import { User, Calendar, Mail, Phone } from "lucide-react";

const STAGE_LABELS = {
  applied: "Applied",
  in_review: "In Review",
  interview: "Interview",
  offer: "Offer",
};

export function CandidateHeader({ candidate, onClose }) {
  if (!candidate) return null;

  const { id, name, email, phone, stage, applied_at } = candidate;
  const stageLabel = STAGE_LABELS[stage] || stage || "Applied";
  const formattedDate = formatApplicationDate(applied_at);

  return (
    <div className="p-4 border-b border-border bg-card/60 backdrop-blur space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold shrink-0">
            {name ? name.charAt(0).toUpperCase() : <User className="w-5 h-5" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-semibold text-foreground tracking-tight">
                {name}
              </h1>
              <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-secondary text-secondary-foreground">
                {stageLabel}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Candidate #{id.replace("cand_", "")} · Application Review
            </p>
          </div>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-4 self-start sm:self-auto rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background"
            aria-label="Close candidate workspace"
          >
            Close workspace
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs text-muted-foreground border-t border-border/40">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
          <span>Applied: <strong className="font-medium text-foreground">{formattedDate}</strong></span>
        </div>

        <div className="flex items-center gap-1.5">
          <Mail className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
          <span className={email ? "font-medium text-foreground" : "italic text-muted-foreground/70"}>
            {email || "Email not provided"}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <Phone className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
          <span className={phone ? "font-medium text-foreground" : "italic text-muted-foreground/70"}>
            {phone || "Phone not provided"}
          </span>
        </div>
      </div>
    </div>
  );
}

CandidateHeader.propTypes = {
  candidate: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    email: PropTypes.string,
    phone: PropTypes.string,
    stage: PropTypes.string,
    applied_at: PropTypes.string,
  }),
  onClose: PropTypes.func,
};

export default CandidateHeader;
