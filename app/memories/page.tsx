"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Heart, Calendar, ArrowRight } from "lucide-react";

import { FloatingBackgroundWrapper } from "@/components/ui/FloatingBackgroundWrapper";
import { FloatingHeartsBackground } from "@/components/ui/FloatingHeartsBackground";
import { Button } from "@/components/ui/Button";
import { MemoryModal } from "@/components/ui/MemoryModal";
import {
  MEMORIES,
  MEMORIES_HEADING,
  MEMORIES_SUBTITLE,
  MEMORIES_CLOSING,
  MEMORIES_BUTTON_TEXT,
  Memory,
} from "@/lib/memories";
import {
  slideUpVariants,
  timelineLeftVariants,
  timelineRightVariants,
  pageTransitionVariants,
  romanticEase,
} from "@/lib/animations";

export default function MemoriesPage() {
  const router = useRouter();
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [isNavigating, setIsNavigating] = useState<boolean>(false);

  // Subtle parallax: the background and timeline move slightly slower
  const { scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const handleContinue = () => {
    if (isNavigating) return;
    setIsNavigating(true);
    setTimeout(() => {
      router.push("/letter");
    }, 500);
  };

  return (
    <FloatingBackgroundWrapper showOrbs={true}>
      {/* Floating Hearts Background with subtle parallax offset */}
      <motion.div style={{ y: parallaxY }} className="fixed inset-0 pointer-events-none z-0">
        <FloatingHeartsBackground />
      </motion.div>

      {/* Page Transition Wrapper */}
      <AnimatePresence mode="wait">
        <motion.main
          key="memories-page"
          variants={pageTransitionVariants}
          initial="hidden"
          animate={isNavigating ? "exit" : "visible"}
          exit="exit"
          className="relative z-10 min-h-screen w-full"
        >
          {/* Header Section */}
          <motion.header
            variants={slideUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center pt-20 sm:pt-28 md:pt-36 pb-12 sm:pb-16 px-4"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading text-romantic-text font-bold tracking-wide mb-4">
              {MEMORIES_HEADING}
            </h1>
            <p className="text-sm sm:text-base text-romantic-muted font-light max-w-md mx-auto">
              {MEMORIES_SUBTITLE}
            </p>
          </motion.header>

          {/* Timeline Section */}
          <section
            className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-16"
            aria-label="Memories timeline"
          >
            {/* Vertical Timeline Line with subtle parallax */}
            <motion.div
              style={{ y: parallaxY }}
              className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-secondary/60 to-transparent"
              aria-hidden="true"
            />

            {/* Memory Cards */}
            <div className="space-y-16 sm:space-y-20 md:space-y-28">
              {MEMORIES.map((memory, index) => {
                const isLeft = index % 2 === 0;

                return (
                  <div key={memory.id} className="relative">
                    {/* Timeline Heart Connector (desktop only) */}
                    <div className="hidden md:flex absolute left-1/2 top-10 -translate-x-1/2 z-10 items-center justify-center">
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.5,
                          ease: romanticEase,
                          delay: 0.2,
                        }}
                        className="relative"
                      >
                        {/* Glow behind the heart */}
                        <div className="absolute inset-0 w-10 h-10 rounded-full bg-primary/25 blur-lg" />
                        <div className="relative w-10 h-10 rounded-full bg-white/80 border border-secondary/60 flex items-center justify-center shadow-soft backdrop-blur-sm">
                          <Heart className="w-4 h-4 text-primary fill-primary/30" />
                        </div>
                      </motion.div>
                    </div>

                    {/* Card — alternates left/right on desktop, stacks on mobile */}
                    <motion.div
                      variants={isLeft ? timelineLeftVariants : timelineRightVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-60px" }}
                      className={`md:w-[420px] ${
                        isLeft ? "md:mr-auto" : "md:ml-auto"
                      }`}
                    >
                      <article className="glass-card rounded-3xl sm:rounded-4xl overflow-hidden shadow-soft hover:shadow-card-hover transition-shadow duration-500 group">
                        {/* Image with hover zoom & skeleton loading */}
                        <button
                          onClick={() => setSelectedMemory(memory)}
                          className="relative w-full aspect-[9/16] overflow-hidden bg-secondary/20 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/40 focus:ring-offset-2 rounded-t-3xl sm:rounded-t-4xl"
                          aria-label={`View memory: ${memory.title}`}
                        >
                          {/* Skeleton placeholder shimmer */}
                          <div className="absolute inset-0 bg-gradient-to-r from-secondary/20 via-secondary/40 to-secondary/20 animate-pulse" />

                          <Image
                            src={memory.image}
                            alt={memory.title}
                            fill
                            className="object-cover transition-all duration-700 ease-out group-hover:scale-105 relative z-10"
                            sizes="(max-width: 768px) 100vw, 400px"
                          />

                          {/* Hover soft shadow overlay */}
                          <div className="absolute inset-0 z-20 bg-romantic-text/0 group-hover:bg-romantic-text/5 transition-all duration-500" />
                        </button>

                        {/* Card Text Content */}
                        <div className="p-5 sm:p-6 md:p-7 space-y-2.5">
                          {/* Date */}
                          <div className="inline-flex items-center gap-1.5 text-xs text-romantic-muted/60">
                            <Calendar className="w-3.5 h-3.5" />
                            <time>{memory.date}</time>
                          </div>

                          {/* Title */}
                          <h2 className="text-xl sm:text-2xl font-heading font-semibold text-romantic-text">
                            {memory.title}
                          </h2>

                          {/* Description */}
                          <p className="text-xs sm:text-sm text-romantic-muted font-light leading-relaxed">
                            {memory.description}
                          </p>

                          {/* Handwritten caption */}
                          <p className="text-sm sm:text-base font-heading text-primary/50 italic pt-1">
                            &ldquo;{memory.caption}&rdquo;
                          </p>
                        </div>
                      </article>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Bottom Closing Section — fades in after last card is in viewport */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 1.0, ease: romanticEase, delay: 0.3 }}
            className="text-center py-20 sm:py-28 md:py-36 px-4 space-y-8"
          >
            {/* Closing Message */}
            <div className="flex justify-center mb-4">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: romanticEase }}
                className="w-14 h-14 rounded-full bg-secondary/40 border border-secondary flex items-center justify-center shadow-sm"
              >
                <Heart className="w-7 h-7 text-primary fill-primary/20" />
              </motion.div>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading text-romantic-text font-bold max-w-lg mx-auto">
              {MEMORIES_CLOSING}
            </h2>

            {/* Continue Button */}
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: romanticEase, delay: 0.5 }}
            >
              <Button
                variant="primary"
                size="lg"
                onClick={handleContinue}
                disabled={isNavigating}
                rightIcon={<ArrowRight className="w-4 h-4" />}
                className="shadow-soft hover:shadow-glow px-9 py-4 text-base font-semibold tracking-wide"
                aria-label="Continue to love letter"
              >
                {MEMORIES_BUTTON_TEXT}
              </Button>
            </motion.div>
          </motion.section>
        </motion.main>
      </AnimatePresence>

      {/* Fullscreen Memory Modal */}
      <MemoryModal
        memory={selectedMemory}
        isOpen={!!selectedMemory}
        onClose={() => setSelectedMemory(null)}
      />
    </FloatingBackgroundWrapper>
  );
}
