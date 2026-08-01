"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Heart } from "lucide-react";
import { LittleThing } from "@/lib/littleThings";
import { cardPulseVariants } from "@/lib/animations";

export interface FlipCardProps {
  item: LittleThing;
  isFlipped: boolean;
  isPulsing?: boolean;
  onFlip: () => void;
}

/**
 * Reusable 3D FlipCard component featuring spring physics flip animation,
 * hover elevation, handwritten back note, and keyboard accessibility.
 */
export const FlipCard: React.FC<FlipCardProps> = ({
  item,
  isFlipped,
  isPulsing = false,
  onFlip,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onFlip();
    }
  };

  return (
    <div
      tabIndex={0}
      role="button"
      aria-label={`Little thing: ${item.title}. ${isFlipped ? "Flipped, showing description." : "Tap to flip."
        }`}
      aria-expanded={isFlipped}
      onClick={onFlip}
      onKeyDown={handleKeyDown}
      className="group relative w-full h-64 sm:h-72 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/40 rounded-3xl"
      style={{ perspective: 1000 }}
    >
      {/* Motion Card Inner Container */}
      <motion.div
        variants={cardPulseVariants}
        animate={isPulsing && !isFlipped ? "pulse" : "idle"}
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
        className="w-full h-full relative rounded-3xl transition-shadow duration-500 shadow-soft group-hover:shadow-card-hover"
      >
        {/* Animated 3D Rotation Container */}
        <motion.div
          animate={{
            rotateY: isFlipped ? 180 : 0,
            y: isFlipped ? -5 : 0,
          }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          style={{ transformStyle: "preserve-3d" }}
          className="w-full h-full relative rounded-3xl"
        >
          {/* FRONT SIDE */}
          <div
            style={{ backfaceVisibility: "hidden" }}
            className="absolute inset-0 w-full h-full glass-card rounded-3xl p-6 flex flex-col items-center justify-between text-center border border-white/80"
          >
            {/* Top Accent Icon */}
            <div className="w-full flex justify-end text-primary/40">
              <Sparkles className="w-4 h-4" />
            </div>

            {/* Main Content */}
            <div className="space-y-3 my-auto">
              <div className="text-4xl sm:text-5xl select-none transform transition-transform duration-300 group-hover:scale-110">
                {item.emoji}
              </div>
              <h3 className="text-xl sm:text-2xl font-heading font-semibold text-romantic-text tracking-wide">
                {item.title}
              </h3>
            </div>

            {/* Bottom Tap Hint */}
            <div className="text-[11px] text-romantic-muted/50 font-light flex items-center gap-1">
              <span>Tap to reveal</span>
              <Heart className="w-3 h-3 text-primary/40 fill-primary/20" />
            </div>
          </div>

          {/* BACK SIDE */}
          <div
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
            className="absolute inset-0 w-full h-full glass-card rounded-3xl p-6 flex flex-col justify-between text-center border border-primary/30 bg-white/80"
          >
            {/* Top Back Accent */}
            <div className="w-full flex justify-between items-center text-primary/50 text-xs">
              <span className="font-heading font-bold">{item.emoji}</span>
              <Heart className="w-3.5 h-3.5 fill-primary/30" />
            </div>

            {/* Description */}
            <div className="space-y-3 my-auto">
              <p className="text-xs sm:text-sm text-romantic-muted font-light leading-relaxed">
                {item.description}
              </p>

              {/* Handwritten Touch */}
              <p className="text-sm sm:text-base font-heading text-primary font-bold italic pt-1">
                &ldquo;{item.note}&rdquo;
              </p>
            </div>

            {/* Bottom Back Hint */}
            <div className="text-[11px] text-romantic-muted/50 font-light">
              <span>Tap to flip back</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};
