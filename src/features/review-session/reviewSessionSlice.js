import { createSlice } from "@reduxjs/toolkit";
import { SESSION_STATUS } from "./reviewSessionConstants";

const initialState = {
  currentIndex: 0,
  totalCandidates: 0,
  reviewedIds: [],
  status: SESSION_STATUS.IDLE,
  goal: null,
};

export const reviewSessionSlice = createSlice({
  name: "reviewSession",
  initialState,
  reducers: {
    startSession(state, action) {
      const { goal, totalCandidates = 0, initialIndex = 0 } = action.payload || {};
      state.goal = goal || null;
      state.totalCandidates = totalCandidates;
      state.currentIndex = Math.max(0, Math.min(initialIndex, Math.max(0, totalCandidates - 1)));
      state.status = SESSION_STATUS.ACTIVE;
      state.reviewedIds = [];
    },
    setCurrentIndex(state, action) {
      const newIndex = action.payload;
      if (newIndex >= 0 && newIndex < state.totalCandidates) {
        state.currentIndex = newIndex;
      }
    },
    nextCandidate(state) {
      if (state.currentIndex < state.totalCandidates - 1) {
        state.currentIndex += 1;
      } else if (state.totalCandidates > 0) {
        state.status = SESSION_STATUS.COMPLETED;
      }
    },
    previousCandidate(state) {
      if (state.currentIndex > 0) {
        state.currentIndex -= 1;
        if (state.status === SESSION_STATUS.COMPLETED) {
          state.status = SESSION_STATUS.ACTIVE;
        }
      }
    },
    markReviewed(state, action) {
      const candidateId = action.payload;
      if (candidateId && !state.reviewedIds.includes(candidateId)) {
        state.reviewedIds.push(candidateId);
      }
    },
    completeSession(state) {
      state.status = SESSION_STATUS.COMPLETED;
    },
    endSession(state) {
      state.currentIndex = 0;
      state.totalCandidates = 0;
      state.reviewedIds = [];
      state.status = SESSION_STATUS.IDLE;
      state.goal = null;
    },
  },
});

export const {
  startSession,
  setCurrentIndex,
  nextCandidate,
  previousCandidate,
  markReviewed,
  completeSession,
  endSession,
} = reviewSessionSlice.actions;

export default reviewSessionSlice.reducer;
