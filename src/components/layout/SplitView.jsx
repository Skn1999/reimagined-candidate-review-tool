import React from "react";
import PropTypes from "prop-types";
import { cn } from "@/utils/cn";

export const SplitView = React.forwardRef(
  (
    {
      className,
      left,
      right,
      leftWidth = "w-full lg:w-[380px] xl:w-[420px]",
      emptyRightState,
      leftClassName,
      rightClassName,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex-1 flex flex-col lg:flex-row w-full h-full min-h-0 overflow-hidden bg-background",
          className
        )}
        {...props}
      >
        {/* Left pane: Queue / List area - Scrollable within scope */}
        <section
          aria-label="Candidate Queue"
          className={cn(
            "shrink-0 h-full min-h-0 overflow-y-auto border-b lg:border-b-0 lg:border-r border-border bg-background scrollbar-thin",
            leftWidth,
            leftClassName
          )}
        >
          {left}
        </section>

        {/* Right pane: Workspace / Detail area */}
        <section
          aria-label="Candidate Workspace"
          className={cn(
            "flex-1 h-full min-h-0 min-w-0 overflow-hidden bg-background-subtle/40",
            rightClassName
          )}
        >
          {right ? (
            right
          ) : emptyRightState ? (
            emptyRightState
          ) : (
            <div className="h-full flex items-center justify-center p-8 text-center text-muted-foreground">
              <div className="max-w-sm space-y-2">
                <p className="text-sm font-medium text-foreground">No candidate selected</p>
                <p className="text-xs text-muted-foreground">
                  Select a candidate from the queue on the left to begin reviewing their application.
                </p>
              </div>
            </div>
          )}
        </section>
      </div>
    );
  }
);

SplitView.displayName = "SplitView";

SplitView.propTypes = {
  className: PropTypes.string,
  left: PropTypes.node,
  right: PropTypes.node,
  leftWidth: PropTypes.string,
  emptyRightState: PropTypes.node,
  leftClassName: PropTypes.string,
  rightClassName: PropTypes.string,
};

export default SplitView;
