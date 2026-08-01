"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface FloatingBackgroundWrapperProps {
  children: React.ReactNode;
  className?: string;
  showOrbs?: boolean;
}

/**
 * Background wrapper component rendering subtle, floating romantic ambient glowing orbs
 * and soft gradient backdrops without obstructing foreground elements.
 */
export const FloatingBackgroundWrapper: React.FC<FloatingBackgroundWrapperProps> = ({
  children,
  className,
  showOrbs = true,
}) => {
  return (
    <div className={cn("relative min-h-screen w-full overflow-hidden bg-romantic-bg", className)}>
      {showOrbs && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          {/* Top Left Floating Soft Pink Orb */}
          <motion.div
            animate={{
              x: [0, 30, 0],
              y: [0, -40, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
            className="romantic-orb w-72 h-72 sm:w-[450px] sm:h-[450px] bg-primary/20 -top-20 -left-20"
          />

          {/* Top Right Accent Glow Orb */}
          <motion.div
            animate={{
              x: [0, -30, 0],
              y: [0, 50, 0],
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
            className="romantic-orb w-80 h-80 sm:w-[500px] sm:h-[500px] bg-accent/25 top-1/4 -right-24"
          />

          {/* Bottom Left Secondary Soft Orb */}
          <motion.div
            animate={{
              x: [0, 40, 0],
              y: [0, 30, 0],
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
            className="romantic-orb w-64 h-64 sm:w-[400px] sm:h-[400px] bg-secondary/40 bottom-20 left-10"
          />

          {/* Subtle Grid Overlay Texture */}
          <div className="absolute inset-0 opacity-[0.015] bg-[radial-gradient(#3D314A_1px,transparent_1px)] [background-size:24px_24px]" />
        </div>
      )}

      {/* Foreground Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
