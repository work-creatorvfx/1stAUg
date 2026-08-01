"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

export interface CardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  glass?: boolean;
  padding?: "none" | "sm" | "md" | "lg" | "xl";
}

const paddingStyles = {
  none: "p-0",
  sm: "p-4 sm:p-5",
  md: "p-6 sm:p-8",
  lg: "p-8 sm:p-10",
  xl: "p-10 sm:p-12",
};

/**
 * Luxurious Card component featuring glassmorphism, soft ambient shadows, large rounded corners,
 * and optional Framer Motion hover elevation.
 */
export const Card: React.FC<CardProps> = ({
  children,
  className,
  hoverEffect = true,
  glass = true,
  padding = "md",
  ...props
}) => {
  return (
    <motion.div
      whileHover={
        hoverEffect
          ? { y: -6, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }
          : undefined
      }
      className={cn(
        "rounded-3xl sm:rounded-4xl transition-all duration-300 relative overflow-hidden",
        glass ? "glass-card" : "bg-white/60 shadow-soft border border-secondary/30",
        paddingStyles[padding],
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};
