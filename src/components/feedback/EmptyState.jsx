import PropTypes from "prop-types";
import { Inbox } from "lucide-react";
import { cn } from "@/utils/cn";

export function EmptyState({
  title = "No items found",
  description,
  icon: Icon = Inbox,
  action,
  className = "",
  children,
}) {
  return (
    <div
      role="region"
      aria-label={title}
      className={cn(
        "flex flex-col items-center justify-center text-center p-8 rounded-lg border border-dashed border-border bg-card/40 space-y-3",
        className
      )}
    >
      <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
        <Icon className="w-5 h-5" aria-hidden="true" />
      </div>

      <div className="space-y-1 max-w-sm">
        <h3 className="text-sm font-semibold text-foreground tracking-tight">
          {title}
        </h3>
        {description && (
          <p className="text-xs text-muted-foreground leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {(action || children) && (
        <div className="pt-2 flex items-center gap-2">
          {action}
          {children}
        </div>
      )}
    </div>
  );
}

EmptyState.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  icon: PropTypes.elementType,
  action: PropTypes.node,
  className: PropTypes.string,
  children: PropTypes.node,
};

export default EmptyState;
