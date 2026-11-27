import { configureStore } from "@reduxjs/toolkit";
import attentionMapReducer from "@/features/attention-map/attentionMapSlice";
import goalsReducer from "@/features/goals/goalsSlice";
import queueReducer from "@/features/queue/queueSlice";
import candidateWorkspaceReducer from "@/features/candidate-workspace/candidateSlice";
import reviewSessionReducer from "@/features/review-session/reviewSessionSlice";

export const store = configureStore({
  reducer: {
    attentionMap: attentionMapReducer,
    goals: goalsReducer,
    queue: queueReducer,
    candidateWorkspace: candidateWorkspaceReducer,
    reviewSession: reviewSessionReducer,
  },
});

export default store;
