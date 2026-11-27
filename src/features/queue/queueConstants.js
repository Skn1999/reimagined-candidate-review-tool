export const SORT_OPTIONS = [
  {
    id: "applied_asc",
    label: "Oldest application date",
    field: "applied_at",
    order: "asc",
  },
  {
    id: "applied_desc",
    label: "Newest application date",
    field: "applied_at",
    order: "desc",
  },
  {
    id: "name_asc",
    label: "Candidate name (A–Z)",
    field: "name",
    order: "asc",
  },
  {
    id: "name_desc",
    label: "Candidate name (Z–A)",
    field: "name",
    order: "desc",
  },
];

export const QUEUE_MESSAGES = {
  loading: "Generating transparent candidate queue...",
  emptyTitle: "No candidates found",
  emptyDescription: "There are no candidates matching the criteria for this review activity.",
  errorTitle: "Unable to load candidate queue",
  errorDescription: "We encountered a temporary issue loading candidates for this queue. You can retry safely.",
};
