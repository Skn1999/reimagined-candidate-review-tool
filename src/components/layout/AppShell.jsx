import React from "react";
import PropTypes from "prop-types";
import { cn } from "@/utils/cn";

export const AppShell = React.forwardRef(
  (
    {
      className,
      header,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "h-screen max-h-screen bg-background text-foreground flex flex-col overflow-hidden antialiased selection:bg-accent selection:text-foreground",
          className
        )}
        {...props}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>
        {header ? (
          header
        ) : (
          <header className="sticky top-0 z-40 h-12 shrink-0 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 sm:px-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="h-4 w-4 rounded-sm bg-primary flex items-center justify-center text-[10px] font-bold text-primary-foreground select-none">
                CR
              </span>
              <span className="text-sm font-semibold tracking-tight text-foreground">
                Candidate Review
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-secondary font-medium text-secondary-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                Live Mock API
              </span>
            </div>
          </header>
        )}

        <main id="main-content" className="flex-1 min-h-0 flex flex-col w-full overflow-hidden">
          {children}
        </main>
      </div>
    );
  }
);

AppShell.displayName = "AppShell";

AppShell.propTypes = {
  className: PropTypes.string,
  header: PropTypes.node,
  children: PropTypes.node,
};

export default AppShell;
