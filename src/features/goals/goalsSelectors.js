export const selectGoalsState = (state) => state.goals;

export const selectAvailableGoals = (state) => state.goals.availableGoals;

export const selectSelectedGoal = (state) => state.goals.selectedGoal;

export const selectGoalsStatus = (state) => state.goals.status;

export const selectGoalsFilterStage = (state) => state.goals.filterStage;

export const selectFilteredGoals = (state) => {
  const { availableGoals, filterStage } = state.goals;
  if (!filterStage) return availableGoals;
  return availableGoals.filter((g) => g.stage === filterStage);
};
