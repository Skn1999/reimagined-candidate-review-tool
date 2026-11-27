import React from "react";
import PropTypes from "prop-types";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/utils/cn";

export const buttonVariants = {
  variant: {
    default: "bg-primary text-primary-foreground hover:bg-primary-hover shadow-sm",
    destructive: "bg-destructive text-destructive-foreground hover:bg-destructive-hover shadow-sm",
    outline: "border border-border bg-background hover:bg-accent hover:text-accent-foreground shadow-sm",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary-hover",
    ghost: "hover:bg-accent hover:text-accent-foreground",
    link: "text-primary underline-offset-4 hover:underline",
  },
  size: {
    default: "h-9 px-3.5 py-1.5 text-sm",
    sm: "h-8 rounded-md px-2.5 text-xs font-medium",
    lg: "h-10 rounded-md px-5 text-sm font-medium",
    icon: "h-8 w-8 p-0 justify-center",
  },
};

export const Button = React.forwardRef(
  (
    {
      className,
      variant = "default",
      size = "default",
      asChild = false,
      type = "button",
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    const variantClass = buttonVariants.variant[variant] || buttonVariants.variant.default;
    const sizeClass = buttonVariants.size[size] || buttonVariants.size.default;

    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : type}
        className={cn(
          "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md font-medium transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background",
          "disabled:pointer-events-none disabled:opacity-50 select-none cursor-pointer",
          variantClass,
          sizeClass,
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

Button.propTypes = {
  className: PropTypes.string,
  variant: PropTypes.oneOf(["default", "destructive", "outline", "secondary", "ghost", "link"]),
  size: PropTypes.oneOf(["default", "sm", "lg", "icon"]),
  asChild: PropTypes.bool,
  type: PropTypes.string,
  children: PropTypes.node,
};

export default Button;
