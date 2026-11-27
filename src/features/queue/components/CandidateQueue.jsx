import { useState, useMemo } from "react";
import PropTypes from "prop-types";
import { useQueue } from "../hooks/useQueue";
import { QueueHeader } from "./QueueHeader";
import { QueueCriteria } from "./QueueCriteria";
import { QueueViewToggle } from "./QueueViewToggle";
import { CandidateList } from "./CandidateList";
import { QueueGeneration } from "./QueueGeneration";
import { Input, Button } from "@/components/ui";
import { EmptyState } from "@/components/feedback";
import { Search, X, Users } from "lucide-react";


export function CandidateQueue({
  onSelectCandidate,
  onChangeGoal,
  compact = false, // When embedded in SplitView left panel
}) {
  const {
    candidates,
    goal,
    criteria,
    sorting,
    status,
    error,
    total,
    selectedCandidateId,
    viewMode,
    setSorting,
    selectCandidate,
    setViewMode,
    generateQueue,
    isLoading,
  } = useQueue();

  const [searchQuery, setSearchQuery] = useState("");

  const filteredCandidates = useMemo(() => {
    if (!searchQuery.trim()) return candidates;
    const q = searchQuery.toLowerCase().trim();
    return candidates.filter((c) => {
      const nameMatch = (c.name || "").toLowerCase().includes(q);
      const emailMatch = (c.email || "").toLowerCase().includes(q);
      const phoneMatch = (c.phone || "").toLowerCase().includes(q);
      return nameMatch || emailMatch || phoneMatch;
    });
  }, [candidates, searchQuery]);

  const handleSelect = (candidateId) => {
    selectCandidate(candidateId);
    if (onSelectCandidate) {
      onSelectCandidate(candidateId);
    }
  };

  const handleRefresh = () => {
    if (goal) {
      generateQueue(goal);
    }
  };

  return (
    <QueueGeneration
      goal={goal}
      status={status}
      error={error}
      onRetry={handleRefresh}
      onBackToGoals={onChangeGoal}
    >
      <div className="w-full space-y-4">
        {/* Header */}
        <QueueHeader
          goal={goal}
          count={total}
          sorting={sorting}
          onSortChange={setSorting}
          onChangeGoal={onChangeGoal}
          onRefresh={handleRefresh}
          isLoading={isLoading}
          compact={compact}
        />

        {/* Operational criteria & sorting metadata bar */}
        {!compact && (
          <QueueCriteria
            criteria={criteria}
            sorting={sorting}
            count={total}
          />
        )}

        {/* Search and View Controls */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input
              type="search"
              placeholder="Search in this queue..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-8 pl-8 pr-7 text-xs bg-card"
              aria-label="Search within this queue"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {!compact && (
            <QueueViewToggle
              viewMode={viewMode}
              onViewModeChange={setViewMode}
            />
          )}
        </div>

        {/* Candidate Items */}
        {filteredCandidates.length > 0 ? (
          <CandidateList
            candidates={filteredCandidates}
            selectedCandidateId={selectedCandidateId}
            onSelectCandidate={handleSelect}
            viewMode={compact ? "list" : viewMode}
          />
        ) : (
          <EmptyState
            title={`No candidates match "${searchQuery}"`}
            description="Try adjusting your search keywords or clear the filter."
            icon={Users}
            action={
              <Button
                variant="outline"
                size="sm"
                className="h-7 text-xs"
                onClick={() => setSearchQuery("")}
              >
                Clear Search
              </Button>
            }
          />
        )}

      </div>
    </QueueGeneration>
  );
}

CandidateQueue.propTypes = {
  onSelectCandidate: PropTypes.func,
  onChangeGoal: PropTypes.func,
  compact: PropTypes.bool,
};

export default CandidateQueue;
