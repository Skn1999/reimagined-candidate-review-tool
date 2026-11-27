/**
 * Product-defined review goals.
 * Strict rules:
 * - Represents recruiter intent ("What do I want to do?").
 * - No candidate ranking or scorecards.
 * - Transparent criteria and default sorting.
 */
export const GOAL_DEFINITIONS = [
  {
    id: "goal_review_new",
    title: "Review new candidates",
    description: "Process new incoming applications in chronological order.",
    stage: "applied",
    filterType: "all",
    criteria: "Stage = Applied",
    defaultSort: {
      field: "applied_at",
      direction: "asc",
      label: "Oldest application date",
    },
    workflowPurpose: "New Submissions",
  },
  {
    id: "goal_review_decision",
    title: "Review candidates awaiting decision",
    description: "Perform human judgement reviews on candidates in the active evaluation stage.",
    stage: "in_review",
    filterType: "all",
    criteria: "Stage = In Review",
    defaultSort: {
      field: "applied_at",
      direction: "asc",
      label: "Oldest application date",
    },
    workflowPurpose: "Decision Review",
  },
  {
    id: "goal_prepare_interview",
    title: "Prepare for an interview",
    description: "Review answers and candidate background to prepare upcoming interview conversations.",
    stage: "interview",
    filterType: "all",
    criteria: "Stage = Interview",
    defaultSort: {
      field: "applied_at",
      direction: "asc",
      label: "Oldest application date",
    },
    workflowPurpose: "Interview Preparation",
  },
  {
    id: "goal_review_incomplete",
    title: "Review incomplete applications",
    description: "Identify candidates with missing contact details or unanswered form fields.",
    stage: "applied",
    filterType: "incomplete",
    criteria: "Missing contact details or answers (Stage = Applied)",
    defaultSort: {
      field: "applied_at",
      direction: "asc",
      label: "Oldest application date",
    },
    workflowPurpose: "Incomplete Applications",
  },
  {
    id: "goal_review_oldest",
    title: "Review oldest applications",
    description: "Process applications waiting the longest in the applied pipeline.",
    stage: "applied",
    filterType: "oldest",
    criteria: "Stage = Applied (Longest waiting)",
    defaultSort: {
      field: "applied_at",
      direction: "asc",
      label: "Oldest application date",
    },
    workflowPurpose: "Longest Waiting",
  },
  {
    id: "goal_review_offer",
    title: "Review offer stage candidates",
    description: "Verify candidate details and offer progress.",
    stage: "offer",
    filterType: "all",
    criteria: "Stage = Offer",
    defaultSort: {
      field: "applied_at",
      direction: "asc",
      label: "Oldest application date",
    },
    workflowPurpose: "Offer Review",
  },
];

export const getGoalById = (goalId) => {
  return GOAL_DEFINITIONS.find((g) => g.id === goalId) || null;
};

export const getGoalsByStage = (stageId) => {
  if (!stageId) return GOAL_DEFINITIONS;
  return GOAL_DEFINITIONS.filter((g) => g.stage === stageId);
};
