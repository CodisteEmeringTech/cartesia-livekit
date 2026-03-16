import React, { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonProps = {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  state?: "primary" | "secondary" | "destructive";
  size?: "small" | "medium" | "large";
} & ButtonHTMLAttributes<HTMLButtonElement>;

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  disabled,
  state = "primary",
  size = "small",
  ...allProps
}) => {
  let buttonStyles = "";
  if (state === "primary") {
    buttonStyles += ` liquid-button text-white font-semibold`;
  } else if (state === "secondary") {
    buttonStyles += ` frosted-glass text-white/90 hover:text-white hover:bg-white/15`;
  } else if (state === "destructive") {
    buttonStyles = "frosted-glass text-pink-300 hover:text-pink-200 hover:bg-pink-500/20";
  }

  let sizeStyles = "text-xs px-4 py-2 rounded-lg ";
  if (size === "large") {
    sizeStyles = "text-lg px-6 py-3 rounded-xl font-medium ";
  } else if (size === "medium") {
    sizeStyles = "text-sm px-4 py-2 rounded-lg font-semibold ";
  }

  buttonStyles += " " + sizeStyles;

  return (
    <button
      className={`flex flex-row items-center justify-center gap-2 ${
        disabled ? "opacity-50 pointer-events-none" : ""
      } ${buttonStyles} transition-all duration-300 ease-out ${className}`}
      {...allProps}
    >
      {children}
    </button>
  );
};
