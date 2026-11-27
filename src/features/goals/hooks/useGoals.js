import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  selectGoal,
  clearSelectedGoal,
  setFilterStage,
  clearFilterStage,
  resetGoalsState,
} from "../goalsSlice";
import {
  selectAvailableGoals,
  selectSelectedGoal,
  selectGoalsStatus,
  selectGoalsFilterStage,
  selectFilteredGoals,
} from "../goalsSelectors";

export function useGoals() {
  const dispatch = useDispatch();

  const availableGoals = useSelector(selectAvailableGoals);
  const selectedGoal = useSelector(selectSelectedGoal);
  const status = useSelector(selectGoalsStatus);
  const filterStage = useSelector(selectGoalsFilterStage);
  const filteredGoals = useSelector(selectFilteredGoals);

  const handleSelectGoal = useCallback(
    (goalOrId) => {
      dispatch(selectGoal(goalOrId));
    },
    [dispatch]
  );

  const handleClearGoal = useCallback(() => {
    dispatch(clearSelectedGoal());
  }, [dispatch]);

  const handleSetFilterStage = useCallback(
    (stageId) => {
      dispatch(setFilterStage(stageId));
    },
    [dispatch]
  );

  const handleClearFilterStage = useCallback(() => {
    dispatch(clearFilterStage());
  }, [dispatch]);

  const handleReset = useCallback(() => {
    dispatch(resetGoalsState());
  }, [dispatch]);

  return {
    availableGoals,
    filteredGoals,
    selectedGoal,
    status,
    filterStage,
    selectGoal: handleSelectGoal,
    clearGoal: handleClearGoal,
    setFilterStage: handleSetFilterStage,
    clearFilterStage: handleClearFilterStage,
    resetGoals: handleReset,
    isTransitioning: status === "transitioning",
    isReady: status === "ready",
  };
}

export default useGoals;
