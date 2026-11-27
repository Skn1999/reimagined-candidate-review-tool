export const selectAttentionMapState = (state) => state.attentionMap;

export const selectWorkflowStates = (state) => state.attentionMap.workflowStates;

export const selectAttentionMapStatus = (state) => state.attentionMap.status;

export const selectAttentionMapError = (state) => state.attentionMap.error;

export const selectAttentionMapJob = (state) => state.attentionMap.job;

export const selectTotalCandidateCount = (state) => state.attentionMap.totalCandidates;

export const selectSelectedStageId = (state) => state.attentionMap.selectedStageId;

export const selectSelectedStage = (state) => {
  const selectedId = state.attentionMap.selectedStageId;
  if (!selectedId) return null;
  return state.attentionMap.workflowStates.find((s) => s.id === selectedId) || null;
};
