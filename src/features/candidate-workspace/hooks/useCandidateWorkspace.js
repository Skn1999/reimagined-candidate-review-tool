import { useEffect, useCallback, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCandidateDetails,
  clearActiveCandidate,
} from "../candidateSlice";
import {
  selectActiveCandidate,
  selectCandidateStatus,
  selectCandidateError,
} from "../candidateSelectors";
import { extractMissingInformation, DEFAULT_QUESTIONS } from "../candidateUtils";

export function useCandidateWorkspace(candidateId) {
  const dispatch = useDispatch();

  const candidate = useSelector(selectActiveCandidate);
  const status = useSelector(selectCandidateStatus);
  const error = useSelector(selectCandidateError);

  useEffect(() => {
    if (candidateId && (!candidate || candidate.id !== candidateId)) {
      dispatch(fetchCandidateDetails(candidateId));
    }
  }, [dispatch, candidateId, candidate]);

  const refresh = useCallback(() => {
    if (candidateId) {
      return dispatch(fetchCandidateDetails(candidateId));
    }
  }, [dispatch, candidateId]);

  const handleClear = useCallback(() => {
    dispatch(clearActiveCandidate());
  }, [dispatch]);

  const missingInformation = useMemo(() => {
    return extractMissingInformation(candidate, DEFAULT_QUESTIONS);
  }, [candidate]);

  return {
    candidate,
    status,
    error,
    missingInformation,
    refresh,
    clearCandidate: handleClear,
    isLoading: status === "loading",
    isFailed: status === "failed",
    isSucceeded: status === "succeeded",
  };
}

export default useCandidateWorkspace;
