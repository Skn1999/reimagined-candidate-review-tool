import PropTypes from "prop-types";
import { GoalActionList } from "./GoalActionList";
import { Clock } from "lucide-react";
import { motion } from "framer-motion";

/**
 * ExpandedAttentionCard
 * Renders the expanded content of an Attention Map workflow card,
 * revealing operational metrics and intent-based goals.
 */
export function ExpandedAttentionCard({
  stageId,
  observations = [],
  actions = [],
  onSelectGoal,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="overflow-hidden space-y-3 pt-3 border-t border-border/80"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Operational metrics / observations */}
      {observations && observations.length > 0 && (
        <div className="space-y-1.5 py-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
            <Clock className="w-3 h-3" aria-hidden="true" /> Operational Metrics
          </span>
          <ul className="space-y-1 text-xs text-muted-foreground">
            {observations.map((obs, idx) => (
              <li key={idx} className="flex items-center gap-1.5 pl-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-border shrink-0" />
                <span>{obs}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Goal actions list */}
      <div className="space-y-1.5">
        <div className="text-xs font-semibold text-foreground">
          Choose what you would like to do:
        </div>

        <GoalActionList
          actions={actions}
          stageId={stageId}
          onSelectGoal={onSelectGoal}
        />
      </div>
    </motion.div>
  );
}

ExpandedAttentionCard.propTypes = {
  stageId: PropTypes.string.isRequired,
  observations: PropTypes.arrayOf(PropTypes.string),
  actions: PropTypes.arrayOf(PropTypes.object),
  onSelectGoal: PropTypes.func,
};

export default ExpandedAttentionCard;
