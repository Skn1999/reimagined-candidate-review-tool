import PropTypes from "prop-types";
import { CandidateCard } from "./CandidateCard";
import { cn } from "@/utils/cn";

export function CandidateList({
  candidates = [],
  selectedCandidateId,
  onSelectCandidate,
  viewMode = "cards",
}) {
  if (!candidates || candidates.length === 0) {
    return null;
  }

  return (
    <div
      className={cn(
        "w-full",
        viewMode === "cards"
          ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
          : "flex flex-col gap-1.5"
      )}
      role="feed"
      aria-label="Candidate review queue list"
    >
      {candidates.map((candidate) => (
        <CandidateCard
          key={candidate.id}
          candidate={candidate}
          isSelected={selectedCandidateId === candidate.id}
          onSelect={onSelectCandidate}
          viewMode={viewMode}
        />
      ))}
    </div>
  );
}

CandidateList.propTypes = {
  candidates: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
    })
  ),
  selectedCandidateId: PropTypes.string,
  onSelectCandidate: PropTypes.func,
  viewMode: PropTypes.oneOf(["cards", "list"]),
};

export default CandidateList;
