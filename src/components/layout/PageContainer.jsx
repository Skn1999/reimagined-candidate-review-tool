import React from "react";
import PropTypes from "prop-types";
import { cn } from "@/utils/cn";

const sizeClasses = {
  sm: "max-w-3xl",
  default: "max-w-5xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  full: "max-w-none",
};

export const PageContainer = React.forwardRef(
  ({ className, size = "default", children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8",
          sizeClasses[size] || sizeClasses.default,
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

PageContainer.displayName = "PageContainer";

PageContainer.propTypes = {
  className: PropTypes.string,
  size: PropTypes.oneOf(["sm", "default", "lg", "xl", "full"]),
  children: PropTypes.node,
};

export default PageContainer;
