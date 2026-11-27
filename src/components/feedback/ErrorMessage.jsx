import PropTypes from "prop-types";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui";
import { RetryAction } from "./RetryAction";
import { AlertTriangle, X } from "lucide-react";
import { cn } from "@/utils/cn";

export function ErrorMessage({
  title = "An error occurred",
  message,
  context,
  onRetry,
  retryLabel = "Retry",
  isRetrying = false,
  onDismiss,
  variant = "card",
  className = "",
  children,
}) {
  if (variant === "inline") {
    return (
      <div
        role="alert"
        aria-live="assertive"
        className={cn(
          "flex items-center justify-between gap-2 p-2.5 rounded-md text-xs bg-destructive/10 border border-destructive/20 text-destructive",
          className
        )}
      >
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{message || title}</span>
        </div>
        {onRetry && (
          <RetryAction
            onRetry={onRetry}
            isLoading={isRetrying}
            label={retryLabel}
            size="xs"
            variant="outline"
            className="border-destructive/30 text-destructive hover:bg-destructive/10 h-6 px-2 text-[11px]"
          />
        )}
      </div>
    );
  }

  if (variant === "banner") {
    return (
      <div
        role="alert"
        aria-live="assertive"
        className={cn(
          "flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-lg text-xs bg-destructive/10 border border-destructive/20 text-destructive",
          className
        )}
      >
        <div className="flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-0.5">
            <p className="font-semibold">{title}</p>
            {message && <p className="text-destructive/90 text-[11px] leading-relaxed">{message}</p>}
            {context && <p className="text-destructive/75 text-[11px]">{context}</p>}
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
          {onRetry && (
            <RetryAction
              onRetry={onRetry}
              isLoading={isRetrying}
              label={retryLabel}
              variant="outline"
              className="border-destructive/30 text-destructive hover:bg-destructive/10 bg-background text-xs"
            />
          )}
          {children}
          {onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              className="p-1 rounded text-destructive/60 hover:text-destructive focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-destructive"
              aria-label="Dismiss error message"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    );
  }

  // Default 'card' variant
  return (
    <Card
      className={cn(
        "border-destructive/30 bg-destructive/5 shadow-xs text-foreground",
        className
      )}
      role="alert"
      aria-live="assertive"
    >
      <CardHeader className="space-y-1.5 pb-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-destructive shrink-0" aria-hidden="true" />
            <CardTitle className="text-sm font-semibold text-destructive">
              {title}
            </CardTitle>
          </div>
          {onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              className="p-1 rounded text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              aria-label="Dismiss error card"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {message && (
          <CardDescription className="text-xs text-muted-foreground leading-relaxed">
            {message}
          </CardDescription>
        )}

        {context && (
          <p className="text-[11px] text-muted-foreground/80 pt-0.5">
            {context}
          </p>
        )}
      </CardHeader>

      {(onRetry || children) && (
        <CardContent className="pt-0 flex items-center gap-2">
          {onRetry && (
            <RetryAction
              onRetry={onRetry}
              isLoading={isRetrying}
              label={retryLabel}
              variant="outline"
              className="border-destructive/30 text-destructive hover:bg-destructive/10 text-xs"
            />
          )}
          {children}
        </CardContent>
      )}
    </Card>
  );
}

ErrorMessage.propTypes = {
  title: PropTypes.string,
  message: PropTypes.string,
  context: PropTypes.string,
  onRetry: PropTypes.func,
  retryLabel: PropTypes.string,
  isRetrying: PropTypes.bool,
  onDismiss: PropTypes.func,
  variant: PropTypes.oneOf(["card", "inline", "banner"]),
  className: PropTypes.string,
  children: PropTypes.node,
};

export default ErrorMessage;
