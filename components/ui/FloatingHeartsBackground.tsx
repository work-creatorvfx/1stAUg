"use client";

import React from "react";
import { motion } from "framer-motion";

/**
 * Elegant background component rendering 4 slow floating hearts, 2 blurred glowing circles,
 * and subtle twinkling sparkles to create a calm romantic atmosphere.
 */
export const FloatingHeartsBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* 2 Soft Blurred Glowing Circles */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.35, 0.5, 0.35],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 left-1/3 -translate-x-1/2 w-96 h-96 rounded-full bg-primary/20 blur-3xl"
      />

      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.45, 0.3],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute bottom-1/4 right-1/3 translate-x-1/2 w-[420px] h-[420px] rounded-full bg-accent/25 blur-3xl"
      />

      {/* 4 Slow Floating SVG Hearts */}
      {/* Heart 1 - Top Left */}
      <motion.div
        animate={{
          y: [0, -35, 0],
          x: [0, 15, 0],
          rotate: [0, 8, 0],
          opacity: [0.25, 0.45, 0.25],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-16 left-[12%] text-primary/30"
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </motion.div>

      {/* Heart 2 - Top Right */}
      <motion.div
        animate={{
          y: [0, -45, 0],
          x: [0, -20, 0],
          rotate: [0, -10, 0],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3,
        }}
        className="absolute top-24 right-[15%] text-accent/35"
      >
        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </motion.div>

      {/* Heart 3 - Bottom Left */}
      <motion.div
        animate={{
          y: [0, 40, 0],
          x: [0, 25, 0],
          rotate: [0, 12, 0],
          opacity: [0.2, 0.38, 0.2],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.5,
        }}
        className="absolute bottom-20 left-[18%] text-secondary/60"
      >
        <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </motion.div>

      {/* Heart 4 - Bottom Right */}
      <motion.div
        animate={{
          y: [0, 35, 0],
          x: [0, -18, 0],
          rotate: [0, -8, 0],
          opacity: [0.25, 0.42, 0.25],
        }}
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
        className="absolute bottom-28 right-[12%] text-primary/25"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </motion.div>

      {/* Tiny Twinkling Sparkles */}
      <motion.div
        animate={{
          opacity: [0.2, 0.8, 0.2],
          scale: [0.8, 1.2, 0.8],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/3 right-[28%] text-primary/40"
      >
        ✦
      </motion.div>

      <motion.div
        animate={{
          opacity: [0.3, 0.9, 0.3],
          scale: [0.9, 1.3, 0.9],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute bottom-1/3 left-[25%] text-accent/50"
      >
        ✧
      </motion.div>
    </div>
  );
};
