import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  generateQueueForGoal,
  setSorting,
  setSelectedCandidateId,
  clearSelectedCandidateId,
  setViewMode,
  resetQueue,
} from "../queueSlice";
import {
  selectQueueCandidates,
  selectQueueGoal,
  selectQueueCriteria,
  selectQueueSorting,
  selectQueueStatus,
  selectQueueError,
  selectQueueTotal,
  selectSelectedCandidateId,
  selectSelectedCandidateSummary,
  selectQueueViewMode,
} from "../queueSelectors";

export function useQueue() {
  const dispatch = useDispatch();

  const candidates = useSelector(selectQueueCandidates);
  const goal = useSelector(selectQueueGoal);
  const criteria = useSelector(selectQueueCriteria);
  const sorting = useSelector(selectQueueSorting);
  const status = useSelector(selectQueueStatus);
  const error = useSelector(selectQueueError);
  const total = useSelector(selectQueueTotal);
  const selectedCandidateId = useSelector(selectSelectedCandidateId);
  const selectedCandidateSummary = useSelector(selectSelectedCandidateSummary);
  const viewMode = useSelector(selectQueueViewMode);

  const handleGenerateQueue = useCallback(
    (goalDef) => {
      return dispatch(generateQueueForGoal(goalDef));
    },
    [dispatch]
  );

  const handleSetSorting = useCallback(
    (sortOptionOrId) => {
      dispatch(setSorting(sortOptionOrId));
    },
    [dispatch]
  );

  const handleSelectCandidate = useCallback(
    (candidateId) => {
      dispatch(setSelectedCandidateId(candidateId));
    },
    [dispatch]
  );

  const handleClearSelectedCandidate = useCallback(() => {
    dispatch(clearSelectedCandidateId());
  }, [dispatch]);

  const handleSetViewMode = useCallback(
    (mode) => {
      dispatch(setViewMode(mode));
    },
    [dispatch]
  );

  const handleReset = useCallback(() => {
    dispatch(resetQueue());
  }, [dispatch]);

  return {
    candidates,
    goal,
    criteria,
    sorting,
    status,
    error,
    total,
    selectedCandidateId,
    selectedCandidateSummary,
    viewMode,
    generateQueue: handleGenerateQueue,
    setSorting: handleSetSorting,
    selectCandidate: handleSelectCandidate,
    clearSelectedCandidate: handleClearSelectedCandidate,
    setViewMode: handleSetViewMode,
    resetQueue: handleReset,
    isLoading: status === "loading",
    isFailed: status === "failed",
    isSucceeded: status === "succeeded",
  };
}

export default useQueue;
