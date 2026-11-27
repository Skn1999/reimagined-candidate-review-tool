export const selectCandidateWorkspaceState = (state) => state.candidateWorkspace;

export const selectActiveCandidate = (state) => state.candidateWorkspace.candidate;

export const selectCandidateStatus = (state) => state.candidateWorkspace.status;

export const selectCandidateError = (state) => state.candidateWorkspace.error;

export const selectCandidateId = (state) => state.candidateWorkspace.candidate?.id || null;

export const selectStageUpdateStatus = (state) => state.candidateWorkspace.updateStatus;

export const selectStageUpdateError = (state) => state.candidateWorkspace.updateError;
