"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { slideUpVariants } from "@/lib/animations";

export interface SectionWrapperProps extends HTMLMotionProps<"section"> {
  children: React.ReactNode;
  id?: string;
  className?: string;
  containerClassName?: string;
  animate?: boolean;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "full";
}

const maxWidthMap = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  full: "max-w-full",
};

/**
 * Reusable SectionWrapper component providing Apple-inspired responsive spacing,
 * container alignment, and optional Framer Motion scroll animations.
 */
export const SectionWrapper: React.FC<SectionWrapperProps> = ({
  children,
  id,
  className,
  containerClassName,
  animate = true,
  maxWidth = "xl",
  ...props
}) => {
  return (
    <motion.section
      id={id}
      initial={animate ? "hidden" : undefined}
      whileInView={animate ? "visible" : undefined}
      viewport={animate ? { once: true, margin: "-80px" } : undefined}
      variants={animate ? slideUpVariants : undefined}
      className={cn(
        "py-16 sm:py-24 md:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 relative w-full overflow-hidden",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "mx-auto w-full",
          maxWidthMap[maxWidth],
          containerClassName
        )}
      >
        {children}
      </div>
    </motion.section>
  );
};
