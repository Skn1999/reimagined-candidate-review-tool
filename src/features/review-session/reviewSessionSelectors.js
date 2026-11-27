import { SESSION_STATUS } from "./reviewSessionConstants";

export const selectReviewSessionState = (state) => state.reviewSession;

export const selectCurrentIndex = (state) => state.reviewSession.currentIndex;

export const selectTotalSessionCandidates = (state) => state.reviewSession.totalCandidates;

export const selectReviewedCandidateIds = (state) => state.reviewSession.reviewedIds;

export const selectReviewedCount = (state) => state.reviewSession.reviewedIds.length;

export const selectSessionStatus = (state) => state.reviewSession.status;

export const selectSessionGoal = (state) => state.reviewSession.goal;

export const selectIsSessionActive = (state) =>
  state.reviewSession.status === SESSION_STATUS.ACTIVE;

export const selectIsSessionCompleted = (state) =>
  state.reviewSession.status === SESSION_STATUS.COMPLETED;

export const selectReviewProgressPercent = (state) => {
  const { totalCandidates, reviewedIds } = state.reviewSession;
  if (!totalCandidates || totalCandidates === 0) return 0;
  return Math.round((reviewedIds.length / totalCandidates) * 100);
};
