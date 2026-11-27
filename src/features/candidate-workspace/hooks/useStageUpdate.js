import { useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  updateCandidateStage,
  clearStageUpdateStatus,
} from "../candidateSlice";
import {
  selectStageUpdateStatus,
  selectStageUpdateError,
} from "../candidateSelectors";
import { useSnackbar } from "@/components/feedback";

const STAGE_LABELS = {
  applied: "Applied",
  in_review: "In Review",
  interview: "Interview",
  offer: "Offer",
};

export function useStageUpdate(candidate) {
  const dispatch = useDispatch();
  const { showSnackbar } = useSnackbar();
  const updateStatus = useSelector(selectStageUpdateStatus);
  const updateError = useSelector(selectStageUpdateError);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [targetStage, setTargetStage] = useState(null);
  const [lastAttemptedStage, setLastAttemptedStage] = useState(null);

  const handleOpenDialog = useCallback((stage) => {
    setTargetStage(stage);
    setIsDialogOpen(true);
  }, []);

  const handleCloseDialog = useCallback(() => {
    setIsDialogOpen(false);
    setTargetStage(null);
  }, []);

  const handleConfirmUpdate = useCallback(async () => {
    if (!candidate?.id || !targetStage) return;

    const attempted = targetStage;
    const currentLabel = STAGE_LABELS[candidate.stage] || candidate.stage || "Applied";
    const targetLabel = STAGE_LABELS[attempted] || attempted || "Applied";

    setLastAttemptedStage(attempted);
    setIsDialogOpen(false);

    try {
      const resultAction = await dispatch(
        updateCandidateStage({
          candidateId: candidate.id,
          stage: attempted,
        })
      );

      if (updateCandidateStage.fulfilled.match(resultAction)) {
        showSnackbar({
          message: `${candidate.name} moved to ${targetLabel} stage.`,
          type: "success",
        });
      } else {
        const errorMsg = resultAction.payload || "Failed to update candidate stage";
        showSnackbar({
          message: `Unable to update stage: ${errorMsg}. Current stage remains ${currentLabel}.`,
          type: "error",
          action: {
            label: "Retry",
            onClick: async () => {
              const retryAction = await dispatch(
                updateCandidateStage({
                  candidateId: candidate.id,
                  stage: attempted,
                })
              );
              if (updateCandidateStage.fulfilled.match(retryAction)) {
                showSnackbar({
                  message: `${candidate.name} moved to ${targetLabel} stage.`,
                  type: "success",
                });
              }
            },
          },
        });
      }
    } catch (err) {
      showSnackbar({
        message: `Unable to update stage: ${err.message || "Network error"}. Current stage remains ${currentLabel}.`,
        type: "error",
      });
    }
  }, [candidate, targetStage, dispatch, showSnackbar]);

  const handleRetry = useCallback(async () => {
    if (!candidate?.id || !lastAttemptedStage) return;

    const attempted = lastAttemptedStage;
    const targetLabel = STAGE_LABELS[attempted] || attempted || "Applied";

    const resultAction = await dispatch(
      updateCandidateStage({
        candidateId: candidate.id,
        stage: attempted,
      })
    );

    if (updateCandidateStage.fulfilled.match(resultAction)) {
      showSnackbar({
        message: `${candidate.name} moved to ${targetLabel} stage.`,
        type: "success",
      });
    }
  }, [candidate, lastAttemptedStage, dispatch, showSnackbar]);

  const handleDismiss = useCallback(() => {
    dispatch(clearStageUpdateStatus());
  }, [dispatch]);

  return {
    isDialogOpen,
    targetStage,
    lastAttemptedStage,
    updateStatus,
    updateError,
    isUpdating: updateStatus === "loading",
    openStageDialog: handleOpenDialog,
    closeStageDialog: handleCloseDialog,
    confirmStageUpdate: handleConfirmUpdate,
    retryStageUpdate: handleRetry,
    dismissFeedback: handleDismiss,
  };
}

export default useStageUpdate;
