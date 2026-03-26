import React from "react";
import { cn } from "@/src/lib/utils";

interface NeoButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "lime" | "purple" | "white" | "black";
  [key: string]: any;
}

export const NeoButton = ({
  variant = "lime",
  className,
  children,
  ...props
}: NeoButtonProps) => {
  const variants = {
    lime: "bg-lime text-black neo-shadow-hover",
    purple: "bg-purple text-white neo-shadow-hover",
    white: "bg-white text-black neo-shadow-hover",
    black: "bg-black text-white neo-shadow-hover",
  };

  return (
    <button
      className={cn(
        "neo-border px-8 py-4 font-display uppercase tracking-wider transition-all duration-200 active:translate-x-1 active:translate-y-1 active:shadow-none",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
