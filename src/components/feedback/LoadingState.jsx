import PropTypes from "prop-types";
import { Loader2 } from "lucide-react";
import { cn } from "@/utils/cn";
import { motion, useReducedMotion } from "framer-motion";
import { fadeIn, reducedMotion as reducedMotionVariant } from "@/utils/motionVariants";
export function LoadingState({
  title = "Loading...",
  description,
  variant = "section",
  className = "",
  children,
}) {
  const shouldReduceMotion = useReducedMotion();
  const motionProps = shouldReduceMotion ? reducedMotionVariant : fadeIn;

  if (variant === "inline") {
    return (
      <div
        role="status"
        aria-live="polite"
        className={cn("inline-flex items-center gap-2 text-xs text-muted-foreground", className)}
      >
        <Loader2 className="w-3.5 h-3.5 animate-spin text-primary shrink-0" aria-hidden="true" />
        <span>{title}</span>
      </div>
    );
  }

  if (variant === "skeleton") {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-label={title || "Loading content"}
        className={cn("w-full space-y-3 animate-pulse", className)}
      >
        {children || (
          <>
            <div className="h-10 bg-muted/60 rounded-md" />
            <div className="h-24 bg-muted/40 rounded-md" />
            <div className="h-32 bg-muted/40 rounded-md" />
          </>
        )}
      </div>
    );
  }

  if (variant === "full") {
    return (
      <motion.div
        role="status"
        aria-live="polite"
        className={cn(
          "min-h-[50vh] flex flex-col items-center justify-center p-8 text-center",
          className
        )}
        {...motionProps}
      >
        <div className="max-w-sm space-y-3 flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-1">
            <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
          </div>
          <h3 className="text-sm font-semibold text-foreground tracking-tight">{title}</h3>
          {description && (
            <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">{description}</p>
          )}
          {children}
        </div>
      </motion.div>
    );
  }

  // Default 'section' variant
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "p-6 flex flex-col items-center justify-center text-center space-y-2.5 rounded-lg border border-dashed border-border/80 bg-muted/10",
        className
      )}
    >
      <Loader2 className="w-5 h-5 animate-spin text-primary shrink-0" aria-hidden="true" />
      <div className="space-y-1">
        <h4 className="text-xs font-semibold text-foreground">{title}</h4>
        {description && (
          <p className="text-[11px] text-muted-foreground max-w-xs leading-relaxed">{description}</p>
        )}
      </div>
      {children}
    </div>
  );
}

LoadingState.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  variant: PropTypes.oneOf(["full", "section", "inline", "skeleton"]),
  className: PropTypes.string,
  children: PropTypes.node,
};

export default LoadingState;
