"use client";

import React from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "default" | "large";

interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  onClick?: () => void;
  showArrow?: boolean;
  className?: string;
  type?: "button" | "submit";
  ariaLabel?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-dark border border-primary hover:border-primary-dark",
  secondary:
    "bg-secondary text-black hover:bg-secondary-dark hover:text-white border border-secondary hover:border-secondary-dark",
  outline:
    "bg-transparent text-primary border border-primary hover:bg-primary hover:text-white",
  ghost:
    "bg-transparent text-foreground border border-transparent hover:bg-surface-muted",
};

const sizeClasses: Record<ButtonSize, string> = {
  default: "px-6 py-3 text-sm",
  large: "px-8 py-4 text-base",
};

export default function Button({
  children,
  variant = "primary",
  size = "default",
  href,
  onClick,
  showArrow = false,
  className = "",
  type = "button",
  ariaLabel,
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center gap-2 font-body font-medium tracking-wide transition-all duration-300 ease-out cursor-pointer group";

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  const content = (
    <>
      {children}
      {showArrow && (
        <svg
          className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17 8l4 4m0 0l-4 4m4-4H3"
          />
        </svg>
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
