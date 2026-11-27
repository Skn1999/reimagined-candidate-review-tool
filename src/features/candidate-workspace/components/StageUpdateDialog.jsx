import PropTypes from "prop-types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  Button,
} from "@/components/ui";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

const STAGE_LABELS = {
  applied: "Applied",
  in_review: "In Review",
  interview: "Interview",
  offer: "Offer",
};

export function StageUpdateDialog({
  isOpen,
  onOpenChange,
  candidateName,
  currentStage,
  targetStage,
  onConfirm,
  onCancel,
  isLoading = false,
}) {
  const currentLabel = STAGE_LABELS[currentStage] || currentStage || "Applied";
  const targetLabel = STAGE_LABELS[targetStage] || targetStage || "Applied";

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md sm:max-w-md">
        <DialogHeader className="space-y-2">
          <div className="flex items-center gap-2 text-primary">
            <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            <DialogTitle className="text-base font-semibold">
              Confirm Stage Transition
            </DialogTitle>
          </div>
          <DialogDescription className="text-xs text-muted-foreground">
            Please confirm your decision to update this candidate&apos;s workflow status.
          </DialogDescription>
        </DialogHeader>

        <div className="py-3 px-4 rounded-lg bg-muted/40 border border-border/60 space-y-3 my-1">
          <p className="text-xs text-muted-foreground">
            Move <strong className="text-foreground font-semibold">{candidateName || "Candidate"}</strong> from:
          </p>

          <div className="flex items-center justify-between gap-3 p-2.5 rounded-md bg-card border border-border">
            <div className="space-y-0.5">
              <span className="text-[10px] uppercase font-semibold text-muted-foreground tracking-wider">
                Current Stage
              </span>
              <p className="text-xs font-semibold text-foreground">{currentLabel}</p>
            </div>

            <div className="p-1 rounded-full bg-muted text-muted-foreground">
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </div>

            <div className="space-y-0.5 text-right">
              <span className="text-[10px] uppercase font-semibold text-primary tracking-wider">
                Target Stage
              </span>
              <p className="text-xs font-semibold text-primary">{targetLabel}</p>
            </div>
          </div>

          <p className="text-[11px] text-muted-foreground leading-relaxed">
            This action records your explicit human evaluation in the system.
          </p>
        </div>

        <DialogFooter className="gap-2 sm:gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onCancel}
            disabled={isLoading}
            className="text-xs"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="default"
            size="sm"
            onClick={onConfirm}
            disabled={isLoading}
            className="text-xs gap-1.5"
          >
            {isLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />}
            <span>{isLoading ? "Updating Stage..." : "Confirm Stage Update"}</span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

StageUpdateDialog.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onOpenChange: PropTypes.func.isRequired,
  candidateName: PropTypes.string,
  currentStage: PropTypes.string,
  targetStage: PropTypes.string,
  onConfirm: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
};

export default StageUpdateDialog;
