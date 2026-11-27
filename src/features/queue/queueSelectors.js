export const selectQueueState = (state) => state.queue;

export const selectQueueCandidates = (state) => state.queue.candidates;

export const selectQueueGoal = (state) => state.queue.goal;

export const selectQueueCriteria = (state) => state.queue.criteria;

export const selectQueueSorting = (state) => state.queue.sorting;

export const selectQueueStatus = (state) => state.queue.status;

export const selectQueueError = (state) => state.queue.error;

export const selectQueueTotal = (state) => state.queue.candidates.length;

export const selectSelectedCandidateId = (state) => state.queue.selectedCandidateId;

export const selectQueueViewMode = (state) => state.queue.viewMode;

export const selectSelectedCandidateSummary = (state) => {
  const { candidates, selectedCandidateId } = state.queue;
  if (!selectedCandidateId) return null;
  return candidates.find((c) => c.id === selectedCandidateId) || null;
};
