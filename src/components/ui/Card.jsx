import React from "react";
import PropTypes from "prop-types";
import { cn } from "@/utils/cn";

export const Card = React.forwardRef(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-lg border border-border bg-card text-card-foreground shadow-sm transition-colors",
      className
    )}
    {...props}
  >
    {children}
  </div>
));
Card.displayName = "Card";
Card.propTypes = { className: PropTypes.string, children: PropTypes.node };

export const CardHeader = React.forwardRef(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-4 sm:p-5", className)}
    {...props}
  >
    {children}
  </div>
));
CardHeader.displayName = "CardHeader";
CardHeader.propTypes = { className: PropTypes.string, children: PropTypes.node };

export const CardTitle = React.forwardRef(({ className, children, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("text-base font-semibold leading-none tracking-tight text-foreground", className)}
    {...props}
  >
    {children}
  </h3>
));
CardTitle.displayName = "CardTitle";
CardTitle.propTypes = { className: PropTypes.string, children: PropTypes.node };

export const CardDescription = React.forwardRef(({ className, children, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-muted-foreground leading-relaxed", className)}
    {...props}
  >
    {children}
  </p>
));
CardDescription.displayName = "CardDescription";
CardDescription.propTypes = { className: PropTypes.string, children: PropTypes.node };

export const CardContent = React.forwardRef(({ className, children, ...props }, ref) => (
  <div ref={ref} className={cn("p-4 sm:p-5 pt-0 sm:pt-0", className)} {...props}>
    {children}
  </div>
));
CardContent.displayName = "CardContent";
CardContent.propTypes = { className: PropTypes.string, children: PropTypes.node };

export const CardFooter = React.forwardRef(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-4 sm:p-5 pt-0 sm:pt-0", className)}
    {...props}
  >
    {children}
  </div>
));
CardFooter.displayName = "CardFooter";
CardFooter.propTypes = { className: PropTypes.string, children: PropTypes.node };

export default Card;
