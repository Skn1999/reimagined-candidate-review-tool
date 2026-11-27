import { createContext, useContext, useState, useCallback, useRef, useEffect } from "react";
import PropTypes from "prop-types";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, AlertTriangle, Info, X, RefreshCw } from "lucide-react";
import { cn } from "@/utils/cn";

const SnackbarContext = createContext(null);

export function useSnackbar() {
  const context = useContext(SnackbarContext);
  if (!context) {
    throw new Error("useSnackbar must be used within a SnackbarProvider");
  }
  return context;
}

export function SnackbarProvider({ children }) {
  const [snackbar, setSnackbar] = useState(null);
  const timerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const hideSnackbar = useCallback(() => {
    clearTimer();
    setSnackbar(null);
  }, [clearTimer]);

  const showSnackbar = useCallback(
    ({ message, type = "info", action = null, duration = null }) => {
      clearTimer();

      // Default duration: 4000ms for success/info, 7000ms for error
      const autoDismissDuration = duration || (type === "error" ? 7000 : 4000);

      setSnackbar({
        id: Date.now(),
        message,
        type,
        action,
      });

      if (autoDismissDuration > 0) {
        timerRef.current = setTimeout(() => {
          hideSnackbar();
        }, autoDismissDuration);
      }
    },
    [clearTimer, hideSnackbar]
  );

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  const ICONS = {
    success: CheckCircle2,
    error: AlertTriangle,
    info: Info,
  };

  const IconComponent = snackbar ? ICONS[snackbar.type] || Info : Info;

  const motionVariants = shouldReduceMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0 },
      }
    : {
        initial: { opacity: 0, y: 16, scale: 0.95 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 8, scale: 0.95 },
        transition: { duration: 0.18, ease: "easeOut" },
      };

  return (
    <SnackbarContext.Provider value={{ showSnackbar, hideSnackbar }}>
      {children}

      {/* Global Snackbar Viewport */}
      <div
        className="fixed bottom-4 right-4 z-50 flex flex-col items-end pointer-events-none max-w-sm w-full px-2"
        aria-live="polite"
      >
        <AnimatePresence>
          {snackbar && (
            <motion.div
              key={snackbar.id}
              {...motionVariants}
              role={snackbar.type === "error" ? "alert" : "status"}
              aria-live={snackbar.type === "error" ? "assertive" : "polite"}
              className={cn(
                "pointer-events-auto flex items-center justify-between gap-3 p-3 rounded-lg shadow-lg border text-xs w-full backdrop-blur-md",
                snackbar.type === "success" &&
                  "bg-card/95 border-emerald-500/30 text-foreground dark:bg-card/95",
                snackbar.type === "error" &&
                  "bg-card/95 border-destructive/40 text-foreground dark:bg-card/95",
                snackbar.type === "info" &&
                  "bg-card/95 border-border text-foreground dark:bg-card/95"
              )}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <IconComponent
                  className={cn(
                    "w-4 h-4 shrink-0",
                    snackbar.type === "success" && "text-emerald-500",
                    snackbar.type === "error" && "text-destructive",
                    snackbar.type === "info" && "text-primary"
                  )}
                  aria-hidden="true"
                />
                <span className="leading-snug truncate font-medium">
                  {snackbar.message}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {snackbar.action && (
                  <button
                    type="button"
                    onClick={() => {
                      snackbar.action.onClick();
                      hideSnackbar();
                    }}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium bg-muted hover:bg-muted/80 text-foreground transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    <RefreshCw className="w-2.5 h-2.5" aria-hidden="true" />
                    <span>{snackbar.action.label || "Retry"}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={hideSnackbar}
                  className="p-1 rounded text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  aria-label="Dismiss notification"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SnackbarContext.Provider>
  );
}

SnackbarProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default SnackbarProvider;
