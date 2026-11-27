import { useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAttentionMapData,
  selectStage,
  clearSelectedStage,
} from "../attentionMapSlice";
import {
  selectWorkflowStates,
  selectAttentionMapStatus,
  selectAttentionMapError,
  selectAttentionMapJob,
  selectTotalCandidateCount,
  selectSelectedStageId,
  selectSelectedStage,
} from "../attentionMapSelectors";

export function useAttentionMap() {
  const dispatch = useDispatch();

  const workflowStates = useSelector(selectWorkflowStates);
  const status = useSelector(selectAttentionMapStatus);
  const error = useSelector(selectAttentionMapError);
  const job = useSelector(selectAttentionMapJob);
  const totalCandidates = useSelector(selectTotalCandidateCount);
  const selectedStageId = useSelector(selectSelectedStageId);
  const selectedStage = useSelector(selectSelectedStage);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchAttentionMapData());
    }
  }, [dispatch, status]);

  const refresh = useCallback(() => {
    return dispatch(fetchAttentionMapData());
  }, [dispatch]);

  const handleSelectStage = useCallback(
    (stageId) => {
      dispatch(selectStage(stageId));
    },
    [dispatch]
  );

  const handleClearSelectedStage = useCallback(() => {
    dispatch(clearSelectedStage());
  }, [dispatch]);

  return {
    workflowStates,
    status,
    error,
    job,
    totalCandidates,
    selectedStageId,
    selectedStage,
    refresh,
    selectStage: handleSelectStage,
    clearSelectedStage: handleClearSelectedStage,
    isLoading: status === "loading",
    isFailed: status === "failed",
    isSucceeded: status === "succeeded",
  };
}

export default useAttentionMap;
