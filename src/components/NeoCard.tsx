import React from "react";
import { cn } from "@/src/lib/utils";

interface NeoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "lime" | "purple" | "white" | "black";
  rotate?: number;
  hoverEffect?: boolean;
  children: React.ReactNode;
  className?: string;
  key?: React.Key;
}

export const NeoCard = ({
  variant = "white",
  className,
  children,
  rotate = 0,
  hoverEffect = true,
  ...props
}: NeoCardProps) => {
  const variants = {
    lime: "bg-lime text-black",
    purple: "bg-purple text-white",
    white: "bg-white text-black",
    black: "bg-black text-white",
  };

  return (
    <div
      className={cn(
        "neo-border neo-shadow p-8 transition-all duration-300",
        variants[variant],
        hoverEffect && "hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]",
        className
      )}
      style={{ transform: `rotate(${rotate}deg)` }}
      {...props}
    >
      {children}
    </div>
  );
};
