"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, ArrowRight } from "lucide-react";

import { FloatingBackgroundWrapper } from "@/components/ui/FloatingBackgroundWrapper";
import { FloatingHeartsBackground } from "@/components/ui/FloatingHeartsBackground";
import { FlipCard } from "@/components/ui/FlipCard";
import { Button } from "@/components/ui/Button";
import { RosePetals } from "@/components/ui/RosePetals";
import {
  LITTLE_THINGS,
  LITTLE_THINGS_HEADING,
  LITTLE_THINGS_SUBTITLE,
  LITTLE_THINGS_CELEBRATION,
  LITTLE_THINGS_BUTTON_TEXT,
} from "@/lib/littleThings";
import {
  slideUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  pageTransitionVariants,
  romanticEase,
} from "@/lib/animations";

export default function LittleThingsPage() {
  const router = useRouter();

  // State Management
  const [flippedIds, setFlippedIds] = useState<Set<string>>(new Set());
  const [pulsingId, setPulsingId] = useState<string | null>(null);
  const [isAllFlipped, setIsAllFlipped] = useState<boolean>(false);
  const [showCelebrationMessage, setShowCelebrationMessage] = useState<boolean>(false);
  const [showButton, setShowButton] = useState<boolean>(false);
  const [isNavigating, setIsNavigating] = useState<boolean>(false);

  // Ref guard: prevents the celebration timers from being scheduled more than once.
  // Using a ref (not state) means React never lists it as a dependency, so changing
  // it never triggers a re-render and never causes the cleanup to cancel our timers.
  const celebrationFiredRef = useRef<boolean>(false);

  const totalItems = LITTLE_THINGS.length;
  const discoveredCount = flippedIds.size;

  // Toggle card flip state
  const handleFlipCard = (id: string) => {
    setFlippedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });

    // Clear pulsing state if current pulsing card is flipped
    if (pulsingId === id) {
      setPulsingId(null);
    }
  };

  // Check 100% completion celebration trigger.
  //
  // BUG FIX: The original code had `isAllFlipped` in the dependency array AND
  // called `setIsAllFlipped(true)` inside the effect. This caused React to run
  // the effect's cleanup function (clearTimeout) the moment `isAllFlipped` changed
  // to true — cancelling the timers before they could fire.
  //
  // Fix: `celebrationFiredRef` is used as a one-shot guard instead. Because refs
  // are never in the dependency array, React never re-runs cleanup when the ref
  // changes, so the timers always complete.
  useEffect(() => {
    if (discoveredCount === totalItems && !celebrationFiredRef.current) {
      celebrationFiredRef.current = true;
      setIsAllFlipped(true);

      // Fade in celebration text after 400ms
      const msgTimer = setTimeout(() => {
        setShowCelebrationMessage(true);
      }, 400);

      // Reveal button after celebration text (~800ms later)
      const btnTimer = setTimeout(() => {
        setShowButton(true);
      }, 1200);

      return () => {
        clearTimeout(msgTimer);
        clearTimeout(btnTimer);
      };
    }
    // Only depend on discoveredCount and totalItems — both are stable primitives.
    // celebrationFiredRef is intentionally omitted: it's a ref, not reactive state.
  }, [discoveredCount, totalItems]);

  // Random Pulse Timer (every 8–15 seconds, pick ONE unflipped card)
  useEffect(() => {
    const scheduleNextPulse = () => {
      const randomInterval = Math.floor(Math.random() * (15000 - 8000 + 1)) + 8000;
      return setTimeout(() => {
        // Find unflipped cards
        const unflipped = LITTLE_THINGS.filter((item) => !flippedIds.has(item.id));
        if (unflipped.length > 0) {
          const randomIndex = Math.floor(Math.random() * unflipped.length);
          const targetId = unflipped[randomIndex].id;

          setPulsingId(targetId);

          // Clear pulse state after 1.2s
          setTimeout(() => {
            setPulsingId((curr) => (curr === targetId ? null : curr));
          }, 1200);
        }

        // Schedule next random pulse
        scheduleNextPulse();
      }, randomInterval);
    };

    const timerId = scheduleNextPulse();
    return () => clearTimeout(timerId);
  }, [flippedIds]);

  // Handle Navigation to /final
  const handleContinue = () => {
    if (isNavigating) return;
    setIsNavigating(true);
    setTimeout(() => {
      router.push("/final");
    }, 500);
  };

  return (
    <FloatingBackgroundWrapper showOrbs={true}>
      {/* Background with floating hearts */}
      <FloatingHeartsBackground />

      {/* Celebration Rose Petals Burst when 100% flipped */}
      {isAllFlipped && <RosePetals count={15} />}

      <AnimatePresence mode="wait">
        <motion.main
          key="little-things-page"
          variants={pageTransitionVariants}
          initial="hidden"
          animate={isNavigating ? "exit" : "visible"}
          exit="exit"
          className="relative z-10 min-h-screen w-full py-16 sm:py-24"
        >
          <div className="w-full max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            
            {/* Header Section */}
            <motion.header
              variants={slideUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-center space-y-3"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-romantic-text text-xs sm:text-sm font-medium border border-secondary/60 mb-2">
                <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                <span>Interactive Love Notes</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading text-romantic-text font-bold tracking-wide">
                {LITTLE_THINGS_HEADING}
              </h1>

              <p className="text-sm sm:text-base text-romantic-muted font-light max-w-md mx-auto">
                {LITTLE_THINGS_SUBTITLE}
              </p>
            </motion.header>

            {/* Cards Grid Section */}
            <motion.section
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
              aria-label="Little things cards grid"
            >
              {LITTLE_THINGS.map((item) => (
                <motion.div key={item.id} variants={staggerItemVariants}>
                  <FlipCard
                    item={item}
                    isFlipped={flippedIds.has(item.id)}
                    isPulsing={pulsingId === item.id}
                    onFlip={() => handleFlipCard(item.id)}
                  />
                </motion.div>
              ))}
            </motion.section>

            {/* Bottom Progress & Celebration Section */}
            <section className="text-center pt-8 space-y-6">
              {/* Dynamic Discovery Progress Counter */}
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-romantic-muted/80 font-medium">
                <Heart className="w-4 h-4 text-primary fill-primary/30" />
                <span>
                  You&apos;ve discovered {discoveredCount} of {totalItems} little things ❤️
                </span>
              </div>

              {/* Celebration Message - Fades in when 100% flipped */}
              <AnimatePresence>
                {showCelebrationMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: romanticEase }}
                    className="space-y-2"
                  >
                    <p className="text-2xl sm:text-3xl font-heading text-primary font-bold">
                      {LITTLE_THINGS_CELEBRATION}
                    </p>
                    <p className="text-xs sm:text-sm text-romantic-muted font-light">
                      And that&apos;s still not everything...
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Continue Button - Only revealed after celebration message */}
              <AnimatePresence>
                {showButton && (
                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.8, ease: romanticEase }}
                    className="pt-4"
                  >
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={handleContinue}
                      disabled={isNavigating}
                      rightIcon={<ArrowRight className="w-4 h-4" />}
                      className="shadow-soft hover:shadow-glow px-9 py-4 text-base font-semibold tracking-wide"
                      aria-label="Navigate to one more surprise"
                    >
                      {LITTLE_THINGS_BUTTON_TEXT}
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>

          </div>
        </motion.main>
      </AnimatePresence>
    </FloatingBackgroundWrapper>
  );
}
