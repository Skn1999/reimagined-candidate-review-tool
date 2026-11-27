import PropTypes from "prop-types";
import { cn } from "@/utils/cn";

/**
 * Contextual Breadcrumbs component
 * Provides lightweight orientation ("Where am I?") without exposing upfront global workflow steps.
 */
export function Breadcrumbs({ items = [], className = "" }) {
  if (!items || items.length === 0) return null;

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        "shrink-0 flex items-center gap-1 text-xs text-muted-foreground px-4 py-2 border-b border-border bg-card/40 backdrop-blur overflow-x-auto",
        className
      )}
    >
      <ol className="flex items-center gap-1 list-none p-0 m-0 whitespace-nowrap">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const isClickable = Boolean(item.onClick) && !isLast;

          return (
            <li key={item.id || index} className="flex items-center gap-1">
              {index > 0 && (
                <span className="text-muted-foreground/40 text-[11px] select-none mx-0.5" aria-hidden="true">
                  /
                </span>
              )}

              {isClickable ? (
                <button
                  type="button"
                  onClick={item.onClick}
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring rounded px-1 py-0.5"
                >
                  {item.label}
                </button>
              ) : (
                <span
                  className={cn(
                    "text-xs px-1 py-0.5",
                    isLast ? "font-semibold text-foreground" : "text-muted-foreground"
                  )}
                  aria-current={isLast ? "page" : undefined}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

Breadcrumbs.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      label: PropTypes.string.isRequired,
      onClick: PropTypes.func,
    })
  ).isRequired,
  className: PropTypes.string,
};

export default Breadcrumbs;
