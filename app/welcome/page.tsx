"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ArrowRight } from "lucide-react";

import { FloatingBackgroundWrapper } from "@/components/ui/FloatingBackgroundWrapper";
import { FloatingHeartsBackground } from "@/components/ui/FloatingHeartsBackground";
import { Button } from "@/components/ui/Button";
import {
  WELCOME_HEADING,
  WELCOME_PARAGRAPH,
  WELCOME_BUTTON_TEXT,
  WELCOME_FOOTER_TEXT,
} from "@/lib/siteContent";
import {
  welcomePageTransitionVariants,
  breathingGlowVariants,
  wordContainerVariants,
  wordRevealVariants,
  premiumButtonVariants,
  subtleFooterVariants,
  WELCOME_TIMINGS,
  romanticEase,
} from "@/lib/animations";

export default function WelcomePage() {
  const router = useRouter();
  const [isNavigating, setIsNavigating] = useState<boolean>(false);
  const [ripple, setRipple] = useState<{ x: number; y: number } | null>(null);

  // Split heading into individual words for smooth word-by-word reveal
  const headingWords = WELCOME_HEADING.split(" ");

  // Click handler with visual ripple feedback before router navigation
  const handleBeginStory = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isNavigating) return;

    const rect = e.currentTarget.getBoundingClientRect();
    setRipple({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });

    setIsNavigating(true);

    // Smooth navigation to /memories after ripple transition
    setTimeout(() => {
      router.push("/memories");
    }, 400);
  };

  return (
    <FloatingBackgroundWrapper showOrbs={true}>
      {/* Ambient background with slow floating hearts & sparkles */}
      <FloatingHeartsBackground />

      <AnimatePresence mode="wait">
        <motion.main
          key="welcome-page"
          variants={welcomePageTransitionVariants}
          initial="hidden"
          animate={isNavigating ? "exit" : "visible"}
          exit="exit"
          className="relative z-10 min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8"
        >
          <article className="w-full max-w-[700px] mx-auto text-center space-y-8 sm:space-y-10 py-12">
            
            {/* Top Breathing Radial Glow & Heart Icon */}
            <header className="relative flex justify-center items-center">
              {/* Soft Breathing Radial Backdrop Glow */}
              <motion.div
                variants={breathingGlowVariants}
                animate="animate"
                className="absolute w-28 h-28 rounded-full bg-primary/25 blur-xl pointer-events-none"
              />

              {/* Heart Icon Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.8,
                  ease: romanticEase,
                  delay: WELCOME_TIMINGS.heartAppearDelay,
                }}
                className="relative z-10 w-16 h-16 rounded-full bg-white/70 glass-card flex items-center justify-center shadow-soft border border-white/80"
              >
                <Heart className="w-8 h-8 text-primary fill-primary/20 animate-pulse" />
              </motion.div>
            </header>

            {/* Heading: Word-by-Word Reveal */}
            <motion.h1
              variants={wordContainerVariants}
              initial="hidden"
              animate="visible"
              className="text-4xl sm:text-5xl md:text-6xl font-heading text-romantic-text font-bold tracking-wide leading-tight flex flex-wrap justify-center items-center gap-x-3 gap-y-1"
            >
              {headingWords.map((word, index) => (
                <motion.span
                  key={`${word}-${index}`}
                  variants={wordRevealVariants}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>

            {/* Paragraph: Fades Upward */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1.0,
                ease: romanticEase,
                delay: WELCOME_TIMINGS.paragraphDelay,
              }}
              className="max-w-xl mx-auto"
            >
              <p className="text-base sm:text-lg text-romantic-muted font-light leading-relaxed whitespace-pre-line">
                {WELCOME_PARAGRAPH}
              </p>
            </motion.div>

            {/* Button Entrance & Click Action */}
            <motion.div
              variants={premiumButtonVariants}
              initial="hidden"
              animate="visible"
              className="pt-4"
            >
              <Button
                variant="primary"
                size="lg"
                onClick={handleBeginStory}
                disabled={isNavigating}
                rightIcon={<ArrowRight className="w-4 h-4" />}
                className="relative overflow-hidden shadow-soft hover:shadow-glow px-9 py-4 text-base font-semibold tracking-wide"
                aria-label="Begin Our Story"
              >
                {WELCOME_BUTTON_TEXT}

                {/* Click Ripple Effect */}
                {ripple && (
                  <span
                    className="absolute rounded-full bg-white/40 pointer-events-none animate-ping"
                    style={{
                      left: ripple.x - 20,
                      top: ripple.y - 20,
                      width: 40,
                      height: 40,
                    }}
                  />
                )}
              </Button>
            </motion.div>

            {/* Footer Note */}
            <motion.footer
              variants={subtleFooterVariants}
              initial="hidden"
              animate="visible"
              className="pt-8"
            >
              <p className="text-xs sm:text-sm text-romantic-muted/60 font-light tracking-widest uppercase">
                {WELCOME_FOOTER_TEXT}
              </p>
            </motion.footer>

          </article>
        </motion.main>
      </AnimatePresence>
    </FloatingBackgroundWrapper>
  );
}
