import React from "react";
import { cn } from "@/src/lib/utils";

interface MarqueeProps {
  items: string[];
  className?: string;
  reverse?: boolean;
}

export const Marquee = ({ items, className, reverse = false }: MarqueeProps) => {
  return (
    <div
      className={cn(
        "neo-border bg-black py-4 overflow-hidden whitespace-nowrap",
        className
      )}
    >
      <div
        className={cn(
          "inline-block animate-marquee",
          reverse && "animate-marquee-reverse"
        )}
      >
        {[...items, ...items, ...items].map((item, index) => (
          <span
            key={index}
            className="mx-8 font-display text-2xl uppercase text-white"
          >
            {item}
            <span className="ml-8 text-lime">★</span>
          </span>
        ))}
      </div>
    </div>
  );
};
