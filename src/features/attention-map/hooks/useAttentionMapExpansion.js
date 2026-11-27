import { useState, useCallback } from "react";

/**
 * useAttentionMapExpansion
 * Manages accordion expansion state for Attention Map cards, enforcing
 * the rule that only one workflow area can be expanded at a time.
 */
export function useAttentionMapExpansion(initialExpandedStageId = null) {
  const [expandedStageId, setExpandedStageId] = useState(initialExpandedStageId);

  const toggleExpand = useCallback((stageId) => {
    setExpandedStageId((prevId) => (prevId === stageId ? null : stageId));
  }, []);

  const expand = useCallback((stageId) => {
    setExpandedStageId(stageId);
  }, []);

  const collapse = useCallback(() => {
    setExpandedStageId(null);
  }, []);

  const isExpanded = useCallback(
    (stageId) => expandedStageId === stageId,
    [expandedStageId]
  );

  return {
    expandedStageId,
    toggleExpand,
    expand,
    collapse,
    isExpanded,
  };
}

export default useAttentionMapExpansion;
