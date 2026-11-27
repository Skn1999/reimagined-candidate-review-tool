/**
 * Stage display metadata for Attention Map
 * Strictly avoids quality judgements, scores, or rankings.
 */
export const STAGE_CONFIG = {
  applied: {
    id: "applied",
    label: "Applied",
    description: "Initial candidate submissions awaiting initial review.",
    actions: [
      {
        id: "goal_review_new",
        label: "Review new candidates",
        description: "Process new incoming applications in chronological order.",
      },
      {
        id: "goal_review_oldest",
        label: "Review oldest applications",
        description: "Process applications waiting the longest in the applied stage.",
      },
      {
        id: "goal_review_incomplete",
        label: "Review incomplete applications",
        description: "Identify candidates with missing contact details or unanswered fields.",
      },
    ],
  },
  in_review: {
    id: "in_review",
    label: "In Review",
    description: "Candidates under active human evaluation and assessment.",
    actions: [
      {
        id: "goal_review_decision",
        label: "Review candidates awaiting decision",
        description: "Make human judgement evaluations on candidates in active review.",
      },
    ],
  },
  interview: {
    id: "interview",
    label: "Interview",
    description: "Candidates preparing for or currently in interview rounds.",
    actions: [
      {
        id: "goal_prepare_interview",
        label: "Prepare for an interview",
        description: "Review answers and details to prepare interview conversations.",
      },
    ],
  },
  offer: {
    id: "offer",
    label: "Offer",
    description: "Candidates at the final offer and closing stage.",
    actions: [
      {
        id: "goal_review_offer",
        label: "Review offer stage candidates",
        description: "Verify candidate details and offer progress.",
      },
    ],
  },
};

export const ATTENTION_MAP_MESSAGES = {
  emptyTitle: "Everything is up to date",
  emptyDescription: "There are no candidates waiting in these workflows.",
  loading: "Loading workflow candidate distribution...",
  errorTitle: "Unable to load attention map",
  errorDescription: "We encountered an issue loading candidate workload data. You can retry safely.",
};
