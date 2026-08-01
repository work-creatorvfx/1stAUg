"use client";

import React, { useState, useEffect } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

import { FloatingBackgroundWrapper } from "@/components/ui/FloatingBackgroundWrapper";
import { FloatingHeartsBackground } from "@/components/ui/FloatingHeartsBackground";
import { RosePetals } from "@/components/ui/RosePetals";
import { SoftConfetti } from "@/components/ui/SoftConfetti";
import { AmbientAudioPlayer } from "@/components/ui/AmbientAudioPlayer";
import {
  RELATIONSHIP_START_DATE,
  FINAL_HEADING,
  FINAL_MESSAGE,
  FINAL_SIGNATURE_NOTE,
  FINAL_SIGNATURE_SUB,
  FINAL_AUTHOR_NAME,
  FINAL_EPILOGUE_TEXT,
} from "@/lib/finalMessage";
import { romanticEase } from "@/lib/animations";

interface TimeElapsed {
  days: number;
  hours: number;
  minutes: number;
}

export default function FinalPage() {
  const shouldReduceMotion = useReducedMotion();

  // Sequence Stages (1 to 8)
  const [stage, setStage] = useState<number>(1);
  const [showConfetti, setShowConfetti] = useState<boolean>(false);
  const [showPetals, setShowPetals] = useState<boolean>(false);
  const [timeElapsed, setTimeElapsed] = useState<TimeElapsed>({
    days: 0,
    hours: 0,
    minutes: 0,
  });

  // Calculate Relationship Time Elapsed with singular/plural support
  useEffect(() => {
    const calculateTime = () => {
      const start = new Date(RELATIONSHIP_START_DATE).getTime();
      const now = new Date().getTime();
      const diffMs = Math.max(0, now - start);

      const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

      setTimeElapsed({ days, hours, minutes });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  // Timed 8-Stage Entrance Sequence
  useEffect(() => {
    if (shouldReduceMotion) {
      setStage(8);
      setShowConfetti(true);
      setShowPetals(true);
      return;
    }

    const t2 = setTimeout(() => setStage(2), 600); // Heading
    const t3 = setTimeout(() => setStage(3), 1500); // Message
    const t4 = setTimeout(() => setStage(4), 2600); // Counter
    const t5 = setTimeout(() => {
      setStage(5);
      setShowConfetti(true);
      setShowPetals(true);
    }, 3800); // Confetti & Petals
    const t6 = setTimeout(() => setStage(6), 4900); // Signature
    const t7 = setTimeout(() => setStage(7), 6400); // Epilogue text
    const t8 = setTimeout(() => setStage(8), 7500); // Dim main content by 10%

    return () => {
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(t6);
      clearTimeout(t7);
      clearTimeout(t8);
    };
  }, [shouldReduceMotion]);

  // Helper for singular/plural time units
  const formatUnit = (value: number, unit: string) => {
    return `${value} ${unit}${value === 1 ? "" : "s"}`;
  };

  return (
    <FloatingBackgroundWrapper showOrbs={true}>
      {/* Background with floating hearts */}
      <FloatingHeartsBackground />

      {/* Ambient Audio Player with localStorage check */}
      <AmbientAudioPlayer />

      {/* Visual FX: Soft Confetti & Rose Petals */}
      {showConfetti && <SoftConfetti />}
      {showPetals && <RosePetals count={10} />}

      <main
        className="relative z-10 min-h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-8"
        aria-label="Happy Girlfriend Day Final Page"
      >
        <div className="w-full max-w-[800px] mx-auto text-center py-12 space-y-8 sm:space-y-10">
          
          {/* Main Content Group - Dims by 10% (opacity 0.88) during Stage 8 */}
          <motion.div
            animate={{
              opacity: stage >= 8 ? 0.88 : 1,
            }}
            transition={{ duration: 1.5, ease: romanticEase }}
            className="space-y-8 sm:space-y-10"
          >
            {/* Top Glowing Heart with Slow Heartbeat Loop in final stage */}
            <div className="flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{
                  opacity: stage >= 1 ? 1 : 0,
                  scale: stage >= 8 ? [1, 1.12, 1] : stage >= 1 ? 1 : 0.7,
                }}
                transition={
                  stage >= 8
                    ? {
                        duration: 4.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                    : { duration: 0.8, ease: romanticEase }
                }
                className="relative w-16 h-16 rounded-full bg-white/70 glass-card flex items-center justify-center shadow-soft border border-white/80"
              >
                <Heart className="w-8 h-8 text-primary fill-primary/30" />
              </motion.div>
            </div>

            {/* Stage 2: Heading */}
            {stage >= 2 && (
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: romanticEase }}
                className="text-4xl sm:text-5xl md:text-6xl font-heading text-romantic-text font-bold tracking-wide leading-tight"
              >
                {FINAL_HEADING}
              </motion.h1>
            )}

            {/* Stage 3: Personal Message */}
            {stage >= 3 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, ease: romanticEase }}
                className="max-w-xl mx-auto"
              >
                <p className="text-base sm:text-lg text-romantic-muted font-light leading-relaxed">
                  {FINAL_MESSAGE}
                </p>
              </motion.div>
            )}

            {/* Stage 4: Live Dynamic Relationship Counter */}
            {stage >= 4 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.0, ease: romanticEase }}
                className="max-w-md mx-auto p-6 rounded-3xl glass-card border border-secondary/50 shadow-glass space-y-2"
              >
                <div className="flex justify-center text-primary mb-1">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>

                <p className="text-xs uppercase tracking-widest text-romantic-muted/70 font-medium">
                  We&apos;ve shared
                </p>

                <p className="text-xl sm:text-2xl font-body font-semibold text-romantic-text tracking-wide">
                  {formatUnit(timeElapsed.days, "Day")} • {formatUnit(timeElapsed.hours, "Hour")} • {formatUnit(timeElapsed.minutes, "Minute")}
                </p>

                <p className="text-xs sm:text-sm font-heading text-primary font-medium italic pt-1">
                  ...and every second has been my favorite.
                </p>
              </motion.div>
            )}

            {/* Stage 6: Final Signature */}
            {stage >= 6 && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, ease: romanticEase }}
                className="pt-4 space-y-1"
              >
                <p className="text-xs sm:text-sm text-romantic-muted/80 font-light tracking-wider">
                  {FINAL_SIGNATURE_NOTE} {FINAL_SIGNATURE_SUB}
                </p>
                <p className="font-heading text-2xl text-primary font-bold">
                  {FINAL_AUTHOR_NAME}
                </p>
              </motion.div>
            )}
          </motion.div>

          {/* Stage 7 & 8: Final Epilogue Line - Fully Bright (1.0 opacity) */}
          <AnimatePresence>
            {stage >= 7 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, ease: romanticEase }}
                className="pt-12 border-t border-secondary/30 max-w-sm mx-auto z-20"
              >
                <p className="text-lg sm:text-xl font-heading text-romantic-text font-bold whitespace-pre-line leading-relaxed tracking-wide">
                  {FINAL_EPILOGUE_TEXT}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </main>
    </FloatingBackgroundWrapper>
  );
}
