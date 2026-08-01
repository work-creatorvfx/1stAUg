"use client";

import React from "react";
import { motion } from "framer-motion";

export interface RosePetalsProps {
  count?: number;
}

interface PetalData {
  id: number;
  x: number;
  y: number;
  rotate: number;
  scale: number;
  delay: number;
  duration: number;
}

/**
 * RosePetals component rendering an elegant burst of falling/drifting rose petals for ~1 second.
 */
export const RosePetals: React.FC<RosePetalsProps> = ({ count = 10 }) => {
  // Generate deterministic petal parameters based on count
  const petals: PetalData[] = React.useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: (i % 2 === 0 ? 1 : -1) * (30 + (i * 25) % 120),
      y: -40 - (i * 20) % 80,
      rotate: (i * 45) % 360,
      scale: 0.7 + (i % 4) * 0.15,
      delay: (i % 3) * 0.08,
      duration: 1.1 + (i % 3) * 0.2,
    }));
  }, [count]);

  return (
    <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
      {petals.map((p) => (
        <motion.div
          key={p.id}
          initial={{
            opacity: 0,
            x: 0,
            y: 0,
            scale: 0.3,
            rotate: 0,
          }}
          animate={{
            opacity: [0, 0.9, 0.8, 0],
            x: [0, p.x * 0.6, p.x],
            y: [0, p.y, p.y + 120],
            scale: [0.3, p.scale, p.scale * 0.8],
            rotate: [0, p.rotate, p.rotate + 90],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: [0.25, 1, 0.5, 1],
          }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          {/* Rose Petal SVG Shape */}
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="text-primary/70 filter drop-shadow-sm"
          >
            <path
              d="M12 2C8 2 4 6 4 11C4 16 8 21 12 22C16 21 20 16 20 11C20 6 16 2 12 2Z"
              fill="currentColor"
              fillOpacity="0.75"
            />
            <path
              d="M12 4C9 4 6 7 6 11C6 14 9 18 12 20C15 18 18 14 18 11C18 7 15 4 12 4Z"
              fill="#FBCFE8"
              fillOpacity="0.5"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};
