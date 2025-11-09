import { Button } from "@/components/ui/button";
import { ButtonHTMLAttributes, forwardRef } from "react";

// Standardized button variants for brand consistency across all pages
// All buttons use rounded-full, consistent padding, and WHL brand colors

interface StandardButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  size?: "default" | "lg";
}

// Primary CTA - Gold background (main donation/partnership actions)
export const PrimaryButton = forwardRef<HTMLButtonElement, StandardButtonProps>(
  ({ children, size = "lg", className = "", ...props }, ref) => {
    const sizeClasses = size === "lg" 
      ? "text-lg px-12 py-7" 
      : "text-base px-8 py-3";
    
    return (
      <Button
        ref={ref}
        size={size}
        className={`bg-[#D4A574] text-white hover:bg-[#C49563] ${sizeClasses} rounded-full shadow-2xl font-semibold transition-all duration-300 hover:scale-105 ${className}`}
        {...props}
      >
        {children}
      </Button>
    );
  }
);

PrimaryButton.displayName = "PrimaryButton";

// Secondary CTA - Blue background (alternative actions, "learn more" type CTAs)
export const SecondaryButton = forwardRef<HTMLButtonElement, StandardButtonProps>(
  ({ children, size = "lg", className = "", ...props }, ref) => {
    const sizeClasses = size === "lg" 
      ? "text-lg px-12 py-7" 
      : "text-base px-8 py-3";
    
    return (
      <Button
        ref={ref}
        size={size}
        className={`bg-[#2B8EBF] text-white hover:bg-[#1a6b8f] ${sizeClasses} rounded-full shadow-2xl font-semibold transition-all duration-300 hover:scale-105 ${className}`}
        {...props}
      >
        {children}
      </Button>
    );
  }
);

SecondaryButton.displayName = "SecondaryButton";

// Outline Button - Blue border (tertiary actions, less emphasis)
export const OutlineButton = forwardRef<HTMLButtonElement, StandardButtonProps>(
  ({ children, size = "lg", className = "", ...props }, ref) => {
    const sizeClasses = size === "lg" 
      ? "text-lg px-12 py-7" 
      : "text-base px-8 py-3";
    
    return (
      <Button
        ref={ref}
        size={size}
        variant="outline"
        className={`border-2 border-[#2B8EBF] text-[#2B8EBF] hover:bg-[#2B8EBF] hover:text-white ${sizeClasses} rounded-full shadow-lg font-semibold transition-all duration-300 ${className}`}
        {...props}
      >
        {children}
      </Button>
    );
  }
);

OutlineButton.displayName = "OutlineButton";

// Light Outline Button - White border on dark backgrounds
export const LightOutlineButton = forwardRef<HTMLButtonElement, StandardButtonProps>(
  ({ children, size = "lg", className = "", ...props }, ref) => {
    const sizeClasses = size === "lg" 
      ? "text-lg px-12 py-7" 
      : "text-base px-8 py-3";
    
    return (
      <Button
        ref={ref}
        size={size}
        variant="outline"
        className={`border-2 border-white text-white hover:bg-white hover:text-[#2B8EBF] ${sizeClasses} rounded-full shadow-2xl font-semibold transition-all duration-300 ${className}`}
        {...props}
      >
        {children}
      </Button>
    );
  }
);

LightOutlineButton.displayName = "LightOutlineButton";

// Small Button - For cards and inline actions
export const SmallButton = forwardRef<HTMLButtonElement, StandardButtonProps>(
  ({ children, className = "", ...props }, ref) => {
    return (
      <Button
        ref={ref}
        size="default"
        className={`bg-[#2B8EBF] text-white hover:bg-[#1a6b8f] px-6 py-2 rounded-full font-medium transition-all duration-300 ${className}`}
        {...props}
      >
        {children}
      </Button>
    );
  }
);

SmallButton.displayName = "SmallButton";
