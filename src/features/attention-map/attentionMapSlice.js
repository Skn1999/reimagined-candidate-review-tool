import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { candidateApi } from "@/services/api";
import { STAGE_CONFIG } from "./attentionMapConstants";

/**
 * Calculates operational metrics from raw candidate data.
 * Purely objective and strictly non-judgemental.
 */
function computeWorkflowStateData(stageId, candidates = []) {
  const stageCandidates = candidates.filter((c) => c.stage === stageId);
  const now = new Date();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  const olderThan7Days = stageCandidates.filter((c) => {
    if (!c.applied_at) return false;
    const applied = new Date(c.applied_at);
    return applied < sevenDaysAgo;
  }).length;

  const missingContactInfo = stageCandidates.filter(
    (c) => !c.email || !c.phone
  ).length;

  const config = STAGE_CONFIG[stageId] || {
    id: stageId,
    label: stageId,
    description: "",
    actions: [],
  };

  return {
    id: stageId,
    label: config.label,
    description: config.description,
    count: stageCandidates.length,
    observations: [
      olderThan7Days > 0 ? `${olderThan7Days} application${olderThan7Days === 1 ? "" : "s"} older than 7 days` : null,
      missingContactInfo > 0 ? `${missingContactInfo} with missing contact details` : null,
    ].filter(Boolean),
    actions: config.actions || [],
  };
}

export const fetchAttentionMapData = createAsyncThunk(
  "attentionMap/fetchAttentionMapData",
  async (_, { rejectWithValue }) => {
    try {
      const [jobData, allCandidates] = await Promise.all([
        candidateApi.getJob(),
        candidateApi.getAllCandidates({ pageSize: 50 }),
      ]);

      const stages = jobData?.stages || ["applied", "in_review", "interview", "offer"];
      const workflowStates = stages.map((stageId) =>
        computeWorkflowStateData(stageId, allCandidates)
      );

      return {
        job: jobData,
        workflowStates,
        totalCandidates: allCandidates.length,
      };
    } catch (err) {
      return rejectWithValue(err.message || "Failed to load Attention Map data");
    }
  }
);

const initialState = {
  workflowStates: [],
  job: null,
  totalCandidates: 0,
  selectedStageId: null,
  status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

export const attentionMapSlice = createSlice({
  name: "attentionMap",
  initialState,
  reducers: {
    selectStage(state, action) {
      state.selectedStageId = action.payload;
    },
    clearSelectedStage(state) {
      state.selectedStageId = null;
    },
    resetAttentionMap(state) {
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAttentionMapData.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchAttentionMapData.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.workflowStates = action.payload.workflowStates;
        state.job = action.payload.job;
        state.totalCandidates = action.payload.totalCandidates;
        state.error = null;
      })
      .addCase(fetchAttentionMapData.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to load Attention Map data";
      });
  },
});

export const { selectStage, clearSelectedStage, resetAttentionMap } = attentionMapSlice.actions;

export default attentionMapSlice.reducer;
