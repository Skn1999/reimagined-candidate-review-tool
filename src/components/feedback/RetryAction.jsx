import PropTypes from "prop-types";
import { Button } from "@/components/ui";
import { RefreshCw, Loader2 } from "lucide-react";
import { cn } from "@/utils/cn";

export function RetryAction({
  onRetry,
  isLoading = false,
  label = "Retry",
  loadingLabel = "Retrying...",
  variant = "outline",
  size = "sm",
  className = "",
}) {
  if (!onRetry) return null;

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      onClick={onRetry}
      disabled={isLoading}
      className={cn("text-xs gap-1.5", className)}
      aria-label={isLoading ? loadingLabel : label}
    >
      {isLoading ? (
        <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
      ) : (
        <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
      )}
      <span>{isLoading ? loadingLabel : label}</span>
    </Button>
  );
}

RetryAction.propTypes = {
  onRetry: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
  label: PropTypes.string,
  loadingLabel: PropTypes.string,
  variant: PropTypes.string,
  size: PropTypes.string,
  className: PropTypes.string,
};

export default RetryAction;
