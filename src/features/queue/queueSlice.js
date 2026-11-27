import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { candidateApi } from "@/services/api";
import { SORT_OPTIONS } from "./queueConstants";
import { updateCandidateStage } from "../candidate-workspace/candidateSlice";

/**
 * Sorts candidates according to explicit sorting configuration
 */
export function sortCandidates(items = [], sortConfig = SORT_OPTIONS[0]) {
  const sorted = [...items];
  const { field, order } = sortConfig;

  sorted.sort((a, b) => {
    if (field === "applied_at") {
      const dateA = a.applied_at ? new Date(a.applied_at).getTime() : 0;
      const dateB = b.applied_at ? new Date(b.applied_at).getTime() : 0;
      return order === "asc" ? dateA - dateB : dateB - dateA;
    }

    if (field === "name") {
      const nameA = (a.name || "").toLowerCase();
      const nameB = (b.name || "").toLowerCase();
      return order === "asc" ? nameA.localeCompare(nameB) : nameB.localeCompare(nameA);
    }

    return 0;
  });

  return sorted;
}

export const generateQueueForGoal = createAsyncThunk(
  "queue/generateQueueForGoal",
  async (goal, { rejectWithValue }) => {
    try {
      if (!goal) {
        throw new Error("A goal is required to generate a queue.");
      }

      // Fetch candidate summaries
      const candidates = await candidateApi.getAllCandidates({
        stage: goal.stage,
        pageSize: 50,
      });

      // Filter if goal is incomplete applications
      let filtered = candidates;
      if (goal.filterType === "incomplete") {
        filtered = candidates.filter((c) => !c.email || !c.phone);
      }

      // Sort by default goal sort
      const defaultSort = SORT_OPTIONS.find((s) => s.id === "applied_asc") || SORT_OPTIONS[0];
      const sorted = sortCandidates(filtered, defaultSort);

      return {
        goal,
        candidates: sorted,
        rawItems: filtered,
        criteria: goal.criteria,
        sorting: defaultSort,
      };
    } catch (err) {
      return rejectWithValue(err.message || "Failed to generate queue");
    }
  }
);

const initialState = {
  candidates: [],
  rawItems: [],
  goal: null,
  criteria: null,
  sorting: SORT_OPTIONS[0],
  status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  selectedCandidateId: null,
  viewMode: "cards", // 'cards' | 'list'
};

export const queueSlice = createSlice({
  name: "queue",
  initialState,
  reducers: {
    setSorting(state, action) {
      const sortOption = SORT_OPTIONS.find((s) => s.id === action.payload) || action.payload;
      state.sorting = sortOption;
      state.candidates = sortCandidates(state.rawItems, sortOption);
    },
    setSelectedCandidateId(state, action) {
      state.selectedCandidateId = action.payload;
    },
    clearSelectedCandidateId(state) {
      state.selectedCandidateId = null;
    },
    setViewMode(state, action) {
      state.viewMode = action.payload;
    },
    updateCandidateStageInQueue(state, action) {
      const { id, stage } = action.payload;
      const rawItem = state.rawItems.find((c) => c.id === id);
      if (rawItem) {
        rawItem.stage = stage;
      }
      const candidateItem = state.candidates.find((c) => c.id === id);
      if (candidateItem) {
        candidateItem.stage = stage;
      }
    },
    resetQueue(state) {
      state.candidates = [];
      state.rawItems = [];
      state.goal = null;
      state.criteria = null;
      state.status = "idle";
      state.error = null;
      state.selectedCandidateId = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(generateQueueForGoal.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(generateQueueForGoal.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.goal = action.payload.goal;
        state.candidates = action.payload.candidates;
        state.rawItems = action.payload.rawItems;
        state.criteria = action.payload.criteria;
        state.sorting = action.payload.sorting;
        state.selectedCandidateId = action.payload.candidates[0]?.id || null;
        state.error = null;
      })
      .addCase(generateQueueForGoal.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to generate candidate queue";
      })
      .addCase(updateCandidateStage.fulfilled, (state, action) => {
        const updated = action.payload;
        if (updated && updated.id) {
          const rawItem = state.rawItems.find((c) => c.id === updated.id);
          if (rawItem) {
            rawItem.stage = updated.stage;
          }
          const candidateItem = state.candidates.find((c) => c.id === updated.id);
          if (candidateItem) {
            candidateItem.stage = updated.stage;
          }
        }
      });
  },
});

export const {
  setSorting,
  setSelectedCandidateId,
  clearSelectedCandidateId,
  setViewMode,
  updateCandidateStageInQueue,
  resetQueue,
} = queueSlice.actions;

export default queueSlice.reducer;

