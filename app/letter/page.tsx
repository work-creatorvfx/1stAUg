"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ArrowRight } from "lucide-react";

import { FloatingBackgroundWrapper } from "@/components/ui/FloatingBackgroundWrapper";
import { FloatingHeartsBackground } from "@/components/ui/FloatingHeartsBackground";
import { RosePetals } from "@/components/ui/RosePetals";
import { Button } from "@/components/ui/Button";
import {
  LETTER_TITLE,
  LETTER_DATE,
  LETTER_CONTENT,
  LETTER_SIGNATURE,
} from "@/lib/loveLetter";
import {
  pageTransitionVariants,
  envelopeFloatVariants,
  waxSealBreakVariants,
  envelopeFlapVariants,
  letterPaperSlideVariants,
  paragraphStaggerVariants,
  signatureGlowVariants,
  romanticEase,
} from "@/lib/animations";

export default function LetterPage() {
  const router = useRouter();

  // Phase states: 'closed' | 'sealBroken' | 'flapOpen' | 'pause' | 'letterRevealed'
  const [phase, setPhase] = useState<
    "closed" | "sealBroken" | "flapOpen" | "pause" | "letterRevealed"
  >("closed");

  const [showPetals, setShowPetals] = useState<boolean>(false);
  const [showSignature, setShowSignature] = useState<boolean>(false);
  const [showButton, setShowButton] = useState<boolean>(false);
  const [isNavigating, setIsNavigating] = useState<boolean>(false);

  // Trigger Envelope Opening Sequence
  const handleOpenEnvelope = () => {
    if (phase !== "closed") return;

    // 1. Break wax seal
    setPhase("sealBroken");
    setShowPetals(true);

    // 2. Open flap after 400ms
    setTimeout(() => {
      setPhase("flapOpen");
    }, 400);

    // 3. Short 400ms pause showing opened envelope with falling petals
    setTimeout(() => {
      setPhase("pause");
    }, 1000);

    // 4. Slide letter paper upward
    setTimeout(() => {
      setPhase("letterRevealed");
    }, 1450);
  };

  // Keyboard Accessibility for opening envelope with Enter or Space
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.key === "Enter" || e.key === " ") && phase === "closed") {
      e.preventDefault();
      handleOpenEnvelope();
    }
  };

  // Reveal signature & button in timed sequence after letter paper slides up
  useEffect(() => {
    if (phase === "letterRevealed") {
      // Calculate delay based on paragraph count (each paragraph has 0.8s stagger)
      const paragraphTotalTime = LETTER_CONTENT.length * 900 + 800;

      // Reveal signature
      const sigTimer = setTimeout(() => {
        setShowSignature(true);
      }, paragraphTotalTime);

      // Reveal Continue button after signature
      const btnTimer = setTimeout(() => {
        setShowButton(true);
      }, paragraphTotalTime + 1200);

      return () => {
        clearTimeout(sigTimer);
        clearTimeout(btnTimer);
      };
    }
  }, [phase]);

  // Navigate to /reasons
  const handleContinue = () => {
    if (isNavigating) return;
    setIsNavigating(true);
    setTimeout(() => {
      router.push("/little-things");
    }, 500);
  };

  return (
    <FloatingBackgroundWrapper showOrbs={true}>
      {/* Subtle floating romantic background */}
      <FloatingHeartsBackground />

      <AnimatePresence mode="wait">
        <motion.main
          key="letter-page"
          variants={pageTransitionVariants}
          initial="hidden"
          animate={isNavigating ? "exit" : "visible"}
          exit="exit"
          className="relative z-10 min-h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-8"
        >
          {/* Phase 1: Interactive Floating Envelope */}
          {phase !== "letterRevealed" && (
            <motion.div
              variants={envelopeFloatVariants}
              animate={phase === "closed" ? "animate" : undefined}
              className="relative w-full max-w-lg mx-auto flex flex-col items-center justify-center"
            >
              {/* Bursting Rose Petals Overlay */}
              {showPetals && <RosePetals count={12} />}

              {/* Envelope Body Container */}
              <div
                tabIndex={0}
                role="button"
                aria-label="Click or press Enter to open love letter envelope"
                onClick={handleOpenEnvelope}
                onKeyDown={handleKeyDown}
                className="relative w-full aspect-[1.5/1] bg-[#FDFBF7] border border-secondary/50 rounded-3xl shadow-soft hover:shadow-glow transition-all duration-300 cursor-pointer overflow-hidden flex flex-col justify-end p-6 focus:outline-none focus:ring-4 focus:ring-primary/30"
              >
                {/* Envelope Flap (3D Flip Animation) */}
                <motion.div
                  variants={envelopeFlapVariants}
                  animate={
                    phase === "flapOpen" || phase === "pause" ? "open" : "closed"
                  }
                  style={{ transformOrigin: "top center" }}
                  className="absolute top-0 left-0 right-0 h-1/2 bg-[#F9F5EE] border-b border-secondary/40 rounded-t-3xl shadow-sm z-20"
                />

                {/* Wax Seal with Heart Icon */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
                  <motion.div
                    variants={waxSealBreakVariants}
                    animate={phase !== "closed" ? "break" : "idle"}
                    className="w-14 h-14 rounded-full bg-primary/90 border-2 border-white shadow-soft flex items-center justify-center text-white cursor-pointer"
                  >
                    <Heart className="w-6 h-6 fill-white" />
                  </motion.div>
                </div>

                {/* Envelope Front Overlay Lines */}
                <div className="w-full text-center space-y-1 z-10 opacity-75">
                  <p className="font-heading text-xl text-romantic-text font-bold">
                    For Someone Special
                  </p>
                  <p className="text-xs text-romantic-muted font-light">
                    Click or press Enter to open ❤️
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Phase 2: Open Letter Stationery Paper */}
          {phase === "letterRevealed" && (
            <motion.div
              variants={letterPaperSlideVariants}
              initial="inside"
              animate="slideUp"
              className="w-full max-w-[800px] mx-auto my-8"
            >
              {/* Paper Stationery Container with Internal Scroll */}
              <motion.article
                variants={signatureGlowVariants}
                animate={showSignature ? "glow" : "idle"}
                className="relative w-full max-h-[82vh] overflow-y-auto rounded-3xl sm:rounded-4xl p-6 sm:p-10 md:p-14 bg-[#FFFDFA] border border-secondary/40 shadow-card-hover text-romantic-text font-body transition-all duration-700"
              >
                {/* Paper Top Texture Accent */}
                <div className="flex items-center justify-between border-b border-secondary/30 pb-4 mb-6 text-xs text-romantic-muted/60">
                  <span className="font-heading text-lg text-primary/70">
                    {LETTER_TITLE}
                  </span>
                  <span>{LETTER_DATE}</span>
                </div>

                {/* Title */}
                <motion.h1
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: romanticEase }}
                  className="text-3xl sm:text-4xl md:text-5xl font-heading text-romantic-text font-bold mb-8 text-center"
                >
                  {LETTER_TITLE}
                </motion.h1>

                {/* Paragraphs - Paragraph-by-Paragraph Reveal */}
                <div className="space-y-6 text-sm sm:text-base md:text-lg text-romantic-text/90 font-light leading-relaxed">
                  {LETTER_CONTENT.map((paragraph, idx) => (
                    <motion.p
                      key={idx}
                      variants={paragraphStaggerVariants}
                      initial="hidden"
                      animate="visible"
                      transition={{
                        duration: 0.8,
                        ease: romanticEase,
                        delay: 0.4 + idx * 0.9,
                      }}
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>

                {/* Signature - Appears Last */}
                <AnimatePresence>
                  {showSignature && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1.0, ease: romanticEase }}
                      className="pt-10 text-right border-t border-secondary/20 mt-10"
                    >
                      <p className="font-heading text-2xl sm:text-3xl text-primary font-bold whitespace-pre-line leading-relaxed">
                        {LETTER_SIGNATURE}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Heart Symbol & Continue Button Section */}
                <AnimatePresence>
                  {showButton && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, ease: romanticEase }}
                      className="pt-12 text-center space-y-6"
                    >
                      <div className="flex justify-center">
                        <Heart className="w-6 h-6 text-primary fill-primary/30 animate-pulse" />
                      </div>

                      <Button
                        variant="primary"
                        size="lg"
                        onClick={handleContinue}
                        disabled={isNavigating}
                        rightIcon={<ArrowRight className="w-4 h-4" />}
                        className="shadow-soft hover:shadow-glow px-9 py-4 text-base font-semibold tracking-wide"
                        aria-label="Continue to reasons"
                      >
                        Continue ❤️
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            </motion.div>
          )}
        </motion.main>
      </AnimatePresence>
    </FloatingBackgroundWrapper>
  );
}
