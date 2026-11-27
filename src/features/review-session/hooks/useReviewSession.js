import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  startSession,
  setCurrentIndex,
  nextCandidate,
  previousCandidate,
  markReviewed,
  completeSession,
  endSession,
} from "../reviewSessionSlice";
import {
  selectCurrentIndex,
  selectTotalSessionCandidates,
  selectReviewedCandidateIds,
  selectReviewedCount,
  selectSessionStatus,
  selectSessionGoal,
  selectIsSessionActive,
  selectIsSessionCompleted,
  selectReviewProgressPercent,
} from "../reviewSessionSelectors";
import { selectQueueCandidates } from "@/features/queue/queueSelectors";
import { setSelectedCandidateId } from "@/features/queue/queueSlice";

export function useReviewSession() {
  const dispatch = useDispatch();

  const currentIndex = useSelector(selectCurrentIndex);
  const totalCandidates = useSelector(selectTotalSessionCandidates);
  const reviewedIds = useSelector(selectReviewedCandidateIds);
  const reviewedCount = useSelector(selectReviewedCount);
  const status = useSelector(selectSessionStatus);
  const goal = useSelector(selectSessionGoal);
  const isActive = useSelector(selectIsSessionActive);
  const isCompleted = useSelector(selectIsSessionCompleted);
  const progressPercent = useSelector(selectReviewProgressPercent);

  const queueCandidates = useSelector(selectQueueCandidates);
  const currentCandidate = queueCandidates[currentIndex] || null;

  const handleStartSession = useCallback(
    (sessionGoal, candidatesList = queueCandidates, initialCandidateId = null) => {
      let initialIdx = 0;
      if (initialCandidateId) {
        const found = candidatesList.findIndex((c) => c.id === initialCandidateId);
        if (found !== -1) initialIdx = found;
      }

      dispatch(
        startSession({
          goal: sessionGoal,
          totalCandidates: candidatesList.length,
          initialIndex: initialIdx,
        })
      );

      if (candidatesList[initialIdx]) {
        dispatch(setSelectedCandidateId(candidatesList[initialIdx].id));
      }
    },
    [dispatch, queueCandidates]
  );

  const handleNext = useCallback(() => {
    if (currentCandidate) {
      dispatch(markReviewed(currentCandidate.id));
    }
    const nextIdx = currentIndex + 1;
    if (nextIdx < queueCandidates.length) {
      dispatch(nextCandidate());
      dispatch(setSelectedCandidateId(queueCandidates[nextIdx].id));
    } else {
      dispatch(completeSession());
    }
  }, [dispatch, currentIndex, queueCandidates, currentCandidate]);

  const handlePrevious = useCallback(() => {
    const prevIdx = currentIndex - 1;
    if (prevIdx >= 0) {
      dispatch(previousCandidate());
      dispatch(setSelectedCandidateId(queueCandidates[prevIdx].id));
    }
  }, [dispatch, currentIndex, queueCandidates]);

  const handleGoToIndex = useCallback(
    (index) => {
      if (index >= 0 && index < queueCandidates.length) {
        dispatch(setCurrentIndex(index));
        dispatch(setSelectedCandidateId(queueCandidates[index].id));
      }
    },
    [dispatch, queueCandidates]
  );

  const handleSelectCandidateById = useCallback(
    (candidateId) => {
      const idx = queueCandidates.findIndex((c) => c.id === candidateId);
      if (idx !== -1) {
        handleGoToIndex(idx);
      }
    },
    [queueCandidates, handleGoToIndex]
  );

  const handleEndSession = useCallback(() => {
    dispatch(endSession());
  }, [dispatch]);

  return {
    currentIndex,
    totalCandidates: totalCandidates || queueCandidates.length,
    reviewedIds,
    reviewedCount,
    status,
    goal,
    isActive,
    isCompleted,
    progressPercent,
    currentCandidate,
    hasNext: currentIndex < queueCandidates.length - 1,
    hasPrevious: currentIndex > 0,
    startSession: handleStartSession,
    nextCandidate: handleNext,
    previousCandidate: handlePrevious,
    goToIndex: handleGoToIndex,
    selectCandidateById: handleSelectCandidateById,
    endSession: handleEndSession,
  };
}

export default useReviewSession;
