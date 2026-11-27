import PropTypes from "prop-types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui";
import { CheckSquare } from "lucide-react";
import { StageSelector } from "./StageSelector";
import { StageUpdateDialog } from "./StageUpdateDialog";
import { useStageUpdate } from "../hooks/useStageUpdate";

export function CandidateActions({ candidate, currentStage }) {
  const {
    isDialogOpen,
    targetStage,
    isUpdating,
    openStageDialog,
    closeStageDialog,
    confirmStageUpdate,
  } = useStageUpdate(candidate);

  if (!candidate) return null;

  const stage = currentStage || candidate.stage || "applied";

  return (
    <Card className="border border-border bg-card shadow-xs">
      <CardHeader className="pb-2.5">
        <div className="flex items-center gap-2">
          <CheckSquare className="w-4 h-4 text-primary" aria-hidden="true" />
          <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Recruiter Actions & Next Steps
          </CardTitle>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 text-xs">
        {/* Stage selection buttons in one line */}
        <StageSelector
          currentStage={stage}
          onSelectStage={openStageDialog}
          disabled={isUpdating}
        />

        {/* Confirmation Modal */}
        <StageUpdateDialog
          isOpen={isDialogOpen}
          onOpenChange={(open) => {
            if (!open) closeStageDialog();
          }}
          candidateName={candidate.name}
          currentStage={stage}
          targetStage={targetStage}
          onConfirm={confirmStageUpdate}
          onCancel={closeStageDialog}
          isLoading={isUpdating}
        />
      </CardContent>
    </Card>
  );
}

CandidateActions.propTypes = {
  candidate: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    stage: PropTypes.string,
  }),
  currentStage: PropTypes.string,
};

export default CandidateActions;
