import { createSlice } from "@reduxjs/toolkit";
import { GOAL_DEFINITIONS, getGoalById } from "./goalDefinitions";

const initialState = {
  availableGoals: GOAL_DEFINITIONS,
  selectedGoal: null,
  status: "idle", // 'idle' | 'transitioning' | 'ready'
  filterStage: null, // filter by stage context from Attention Map
};

export const goalsSlice = createSlice({
  name: "goals",
  initialState,
  reducers: {
    setFilterStage(state, action) {
      state.filterStage = action.payload;
    },
    clearFilterStage(state) {
      state.filterStage = null;
    },
    selectGoal(state, action) {
      const goal = typeof action.payload === "string"
        ? getGoalById(action.payload)
        : action.payload;
      state.selectedGoal = goal;
      state.status = "transitioning";
    },
    setGoalTransitionComplete(state) {
      state.status = "ready";
    },
    clearSelectedGoal(state) {
      state.selectedGoal = null;
      state.status = "idle";
    },
    resetGoalsState(state) {
      state.selectedGoal = null;
      state.status = "idle";
      state.filterStage = null;
    },
  },
});

export const {
  setFilterStage,
  clearFilterStage,
  selectGoal,
  setGoalTransitionComplete,
  clearSelectedGoal,
  resetGoalsState,
} = goalsSlice.actions;

export default goalsSlice.reducer;
