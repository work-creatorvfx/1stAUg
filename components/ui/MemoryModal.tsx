"use client";

import React, { useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, Calendar } from "lucide-react";
import { Memory } from "@/lib/memories";
import {
  modalBackdropVariants,
  modalContentVariants,
} from "@/lib/animations";

export interface MemoryModalProps {
  memory: Memory | null;
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Fullscreen memory viewer modal with dark blurred backdrop,
 * scrapbook-style scale-in animation, focus trapping, and ESC close support.
 */
export const MemoryModal: React.FC<MemoryModalProps> = ({
  memory,
  isOpen,
  onClose,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Close on ESC key press
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  // Focus trap: move focus into modal on open
  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
      // Focus the close button when modal opens
      setTimeout(() => closeButtonRef.current?.focus(), 100);
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKeyDown]);

  return (
    <AnimatePresence>
      {isOpen && memory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Dark Blurred Backdrop */}
          <motion.div
            variants={modalBackdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            className="absolute inset-0 bg-romantic-text/60 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Modal Content */}
          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-label={`Memory: ${memory.title}`}
            variants={modalContentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl sm:rounded-4xl glass-card border border-white/50 shadow-glass"
          >
            {/* Close Button */}
            <button
              ref={closeButtonRef}
              onClick={onClose}
              aria-label="Close memory viewer"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/70 backdrop-blur-sm border border-white/80 flex items-center justify-center text-romantic-text/70 hover:text-primary hover:bg-white transition-all shadow-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/40"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Large Image */}
            <div className="relative w-full aspect-[4/3] overflow-hidden rounded-t-3xl sm:rounded-t-4xl bg-secondary/20">
              <Image
                src={memory.image}
                alt={memory.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 800px"
                priority
              />
            </div>

            {/* Text Content */}
            <div className="p-6 sm:p-8 md:p-10 space-y-4">
              {/* Date Badge */}
              <div className="inline-flex items-center gap-1.5 text-xs text-romantic-muted/70">
                <Calendar className="w-3.5 h-3.5" />
                <span>{memory.date}</span>
              </div>

              {/* Title */}
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-romantic-text">
                {memory.title}
              </h2>

              {/* Description */}
              <p className="text-sm sm:text-base text-romantic-muted font-light leading-relaxed">
                {memory.description}
              </p>

              {/* Handwritten Caption */}
              <p className="text-base sm:text-lg font-heading text-primary/60 italic pt-2">
                &ldquo;{memory.caption}&rdquo;
              </p>

              {/* Bottom Heart Accent */}
              <div className="flex justify-center pt-4">
                <Heart className="w-5 h-5 text-primary/30 fill-primary/15" />
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
