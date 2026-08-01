"use client";

import React from "react";
import { motion } from "framer-motion";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  delay: number;
  duration: number;
  rotation: number;
}

/**
 * SoftConfetti component rendering a single, subtle burst of romantic pastel confetti and sparkles.
 */
export const SoftConfetti: React.FC = () => {
  const particles: Particle[] = React.useMemo(() => {
    const colors = ["#F472B6", "#FBCFE8", "#F9A8D4", "#E879F9", "#FDF2F8"];
    return Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      x: (i % 2 === 0 ? 1 : -1) * (40 + (i * 28) % 180),
      y: -60 - (i * 22) % 120,
      size: 6 + (i % 3) * 4,
      color: colors[i % colors.length],
      delay: (i % 4) * 0.08,
      duration: 1.6 + (i % 3) * 0.3,
      rotation: (i * 60) % 360,
    }));
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{
            opacity: 0,
            x: 0,
            y: 0,
            scale: 0.2,
            rotate: 0,
          }}
          animate={{
            opacity: [0, 0.9, 0.7, 0],
            x: [0, p.x * 0.7, p.x],
            y: [0, p.y, p.y + 140],
            scale: [0.2, 1, 0.6],
            rotate: [0, p.rotation, p.rotation + 180],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: p.id % 2 === 0 ? "50%" : "3px",
          }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 shadow-sm filter drop-shadow-xs"
        />
      ))}
    </div>
  );
};
