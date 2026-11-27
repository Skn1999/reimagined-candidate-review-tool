import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { candidateApi } from "@/services/api";

export const fetchCandidateDetails = createAsyncThunk(
  "candidateWorkspace/fetchCandidateDetails",
  async (candidateId, { rejectWithValue }) => {
    try {
      if (!candidateId) {
        throw new Error("Candidate ID is required.");
      }
      const data = await candidateApi.getCandidateById(candidateId);
      return data;
    } catch (err) {
      return rejectWithValue(err.message || "Failed to load candidate details.");
    }
  }
);

export const updateCandidateStage = createAsyncThunk(
  "candidateWorkspace/updateCandidateStage",
  async ({ candidateId, stage }, { rejectWithValue }) => {
    try {
      if (!candidateId) throw new Error("Candidate ID is required.");
      if (!stage) throw new Error("Stage is required.");
      const updated = await candidateApi.updateCandidateStage(candidateId, stage);
      return updated;
    } catch (err) {
      return rejectWithValue(err.message || "Failed to update candidate stage.");
    }
  }
);

const initialState = {
  candidate: null,
  status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  updateStatus: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
  updateError: null,
  previousStage: null,
};

export const candidateSlice = createSlice({
  name: "candidateWorkspace",
  initialState,
  reducers: {
    clearActiveCandidate(state) {
      state.candidate = null;
      state.status = "idle";
      state.error = null;
      state.updateStatus = "idle";
      state.updateError = null;
      state.previousStage = null;
    },
    resetCandidateState(state) {
      state.candidate = null;
      state.status = "idle";
      state.error = null;
      state.updateStatus = "idle";
      state.updateError = null;
      state.previousStage = null;
    },
    clearStageUpdateStatus(state) {
      state.updateStatus = "idle";
      state.updateError = null;
      state.previousStage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Candidate Details
      .addCase(fetchCandidateDetails.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchCandidateDetails.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.candidate = action.payload;
        state.error = null;
      })
      .addCase(fetchCandidateDetails.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to load candidate details";
      })
      // Update Candidate Stage
      .addCase(updateCandidateStage.pending, (state, action) => {
        state.updateStatus = "loading";
        state.updateError = null;
        if (state.candidate) {
          state.previousStage = state.candidate.stage;
          state.candidate.stage = action.meta.arg.stage;
        }
      })
      .addCase(updateCandidateStage.fulfilled, (state, action) => {
        state.updateStatus = "succeeded";
        state.candidate = action.payload;
        state.updateError = null;
        state.previousStage = null;
      })
      .addCase(updateCandidateStage.rejected, (state, action) => {
        state.updateStatus = "failed";
        state.updateError = action.payload || "Unable to update candidate stage.";
        // Rollback optimistic stage change
        if (state.candidate && state.previousStage) {
          state.candidate.stage = state.previousStage;
        }
        state.previousStage = null;
      });
  },
});

export const {
  clearActiveCandidate,
  resetCandidateState,
  clearStageUpdateStatus,
} = candidateSlice.actions;

export default candidateSlice.reducer;

