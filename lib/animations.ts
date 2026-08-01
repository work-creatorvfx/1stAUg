import { Variants, Transition } from "framer-motion";

/**
 * Custom Apple-style smooth cubic-bezier easing preset.
 */
export const romanticEase: Transition["ease"] = [0.22, 1, 0.36, 1];

/**
 * Standard smooth transition configuration.
 */
export const defaultTransition: Transition = {
  duration: 0.8,
  ease: romanticEase,
};

/**
 * Centralized Timing Constants for Welcome Page Sequence
 */
export const WELCOME_TIMINGS = {
  bgFadeDuration: 0.5,
  heartAppearDelay: 0.3,
  wordStaggerDelay: 0.22,
  paragraphDelay: 1.2,
  buttonDelay: 2.1,
  footerDelay: 2.8,
};

/**
 * Reusable Fade Animation Variants
 */
export const fadeInVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: defaultTransition,
  },
};

/**
 * Reusable Slide Up Animation Variants
 */
export const slideUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: defaultTransition,
  },
};

/**
 * Fade In + Slide Upward Variant
 */
export const fadeInUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 12,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: romanticEase,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: 0.2,
    },
  },
};

/**
 * Word-by-Word Reveal Stagger Container Variant
 */
export const wordContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: WELCOME_TIMINGS.wordStaggerDelay,
      delayChildren: WELCOME_TIMINGS.heartAppearDelay + 0.3,
    },
  },
};

/**
 * Individual Word Reveal Variant (Fades upward smoothly)
 */
export const wordRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: romanticEase,
    },
  },
};

/**
 * Breathing Pulse Animation Variant for Radial Glow behind Heart
 */
export const breathingGlowVariants: Variants = {
  animate: {
    scale: [1, 1.2, 1],
    opacity: [0.35, 0.6, 0.35],
    transition: {
      duration: 5,
      repeat: Infinity,
      repeatType: "mirror",
      ease: "easeInOut",
    },
  },
};

/**
 * Premium Button Entrance Variant (Fade in + move up 10px + scale 0.97 to 1)
 */
export const premiumButtonVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 10,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.9,
      ease: romanticEase,
      delay: WELCOME_TIMINGS.buttonDelay,
    },
  },
};

/**
 * Subtle Footer Note Variant (Fades in last with very low opacity)
 */
export const subtleFooterVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 8,
  },
  visible: {
    opacity: 0.5,
    y: 0,
    transition: {
      duration: 1.2,
      ease: romanticEase,
      delay: WELCOME_TIMINGS.footerDelay,
    },
  },
};

/**
 * Page Level Entrance & Exit Variants for AnimatePresence
 */
export const welcomePageTransitionVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: WELCOME_TIMINGS.bgFadeDuration,
      ease: romanticEase,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: 0.5,
      ease: romanticEase,
    },
  },
};

/**
 * Reusable Stagger Container Variants
 */
export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

/**
 * Child item variant inside a Stagger Container
 */
export const staggerItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: romanticEase,
    },
  },
};

/**
 * Subtle Ambient Floating Motion
 */
export const floatVariants: Variants = {
  animate: {
    y: [0, -15, 0],
    rotate: [0, 2, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      repeatType: "mirror",
      ease: "easeInOut",
    },
  },
};

/**
 * Shake Animation Variant
 */
export const shakeVariants: Variants = {
  idle: { x: 0 },
  shake: {
    x: [0, -12, 12, -9, 9, -5, 5, 0],
    transition: {
      duration: 0.55,
      ease: "easeInOut",
    },
  },
};

/**
 * Heart Beat Animation Variant
 */
export const heartBeatVariants: Variants = {
  animate: {
    scale: [1, 1.25, 1, 1.2, 1],
    transition: {
      duration: 0.8,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

/**
 * Heart Pulse Animation Variant
 */
export const heartPulseVariants: Variants = {
  idle: { scale: 1 },
  pulse: {
    scale: [1, 1.4, 1.15, 1.35, 1],
    transition: {
      duration: 0.9,
      ease: "easeInOut",
    },
  },
};

/**
 * Card Glow Animation Variant
 */
export const glowCardVariants: Variants = {
  idle: {
    boxShadow: "0 8px 32px 0 rgba(244, 114, 182, 0.12)",
    borderColor: "rgba(255, 255, 255, 0.8)",
  },
  glow: {
    boxShadow: "0 0 50px 15px rgba(244, 114, 182, 0.45), 0 0 80px 30px rgba(251, 207, 232, 0.35)",
    borderColor: "rgba(244, 114, 182, 0.8)",
    transition: {
      duration: 0.8,
      ease: romanticEase,
    },
  },
};

/**
 * Cinematic Screen Fade Out Variant
 */
export const screenFadeOutVariants: Variants = {
  visible: {
    opacity: 1,
    scale: 1,
  },
  fadeOut: {
    opacity: 0,
    scale: 1.02,
    transition: {
      duration: 0.6,
      ease: romanticEase,
    },
  },
};

/**
 * Timeline Card Entrance from Left (used on even-index memory cards)
 */
export const timelineLeftVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -30,
    y: 20,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.9,
      ease: romanticEase,
    },
  },
};

/**
 * Timeline Card Entrance from Right (used on odd-index memory cards)
 */
export const timelineRightVariants: Variants = {
  hidden: {
    opacity: 0,
    x: 30,
    y: 20,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.9,
      ease: romanticEase,
    },
  },
};

/**
 * Modal Dark Blurred Backdrop Variant
 */
export const modalBackdropVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.35,
      ease: romanticEase,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.25,
    },
  },
};

/**
 * Modal Content Scale & Fade-In (scrapbook page opening feel)
 */
export const modalContentVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
    y: 20,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: romanticEase,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.92,
    y: 15,
    transition: {
      duration: 0.3,
      ease: romanticEase,
    },
  },
};

/**
 * Reusable Page-Level Transition Variant (for any page with fade-in/fade-out)
 */
export const pageTransitionVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: romanticEase,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: 0.5,
      ease: romanticEase,
    },
  },
};

/**
 * Envelope Floating Animation Variant (gentle 5s float up and down)
 */
export const envelopeFloatVariants: Variants = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 5,
      repeat: Infinity,
      repeatType: "mirror",
      ease: "easeInOut",
    },
  },
};

/**
 * Wax Seal Breaking Animation Variant
 */
export const waxSealBreakVariants: Variants = {
  idle: {
    scale: 1,
    rotate: 0,
    opacity: 1,
  },
  break: {
    scale: [1, 1.2, 0.4],
    rotate: [0, 15, -20],
    opacity: [1, 1, 0],
    transition: {
      duration: 0.6,
      ease: romanticEase,
    },
  },
};

/**
 * Envelope Flap Opening Animation Variant
 */
export const envelopeFlapVariants: Variants = {
  closed: {
    rotateX: 0,
    zIndex: 20,
  },
  open: {
    rotateX: 180,
    zIndex: 5,
    transition: {
      duration: 0.8,
      ease: romanticEase,
    },
  },
};

/**
 * Letter Paper Slide Up Animation Variant with Growing Shadow
 */
export const letterPaperSlideVariants: Variants = {
  inside: {
    y: 120,
    opacity: 0,
    boxShadow: "0 4px 12px rgba(61, 49, 74, 0.05)",
  },
  slideUp: {
    y: 0,
    opacity: 1,
    boxShadow: "0 25px 50px -12px rgba(61, 49, 74, 0.15), 0 10px 25px -5px rgba(244, 114, 182, 0.1)",
    transition: {
      duration: 1.2,
      ease: romanticEase,
    },
  },
};

/**
 * Staggered Paragraph Reveal Variant
 */
export const paragraphStaggerVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: romanticEase,
    },
  },
};

/**
 * Signature Brief Paper Glow Pulse Variant
 */
export const signatureGlowVariants: Variants = {
  idle: {
    boxShadow: "0 20px 40px -15px rgba(61, 49, 74, 0.12)",
    backgroundColor: "rgba(255, 253, 250, 0.95)",
  },
  glow: {
    boxShadow: "0 0 50px 15px rgba(244, 114, 182, 0.3), 0 20px 40px -15px rgba(61, 49, 74, 0.15)",
    backgroundColor: "rgba(255, 255, 255, 1)",
    transition: {
      duration: 0.8,
      ease: romanticEase,
    },
  },
};

/**
 * Card Gentle Pulse Variant (used for random timer pulse on unopened cards)
 */
export const cardPulseVariants: Variants = {
  idle: {
    scale: 1,
    boxShadow: "0 8px 32px 0 rgba(244, 114, 182, 0.12)",
  },
  pulse: {
    scale: [1, 1.05, 1],
    boxShadow: [
      "0 8px 32px 0 rgba(244, 114, 182, 0.12)",
      "0 0 35px 10px rgba(244, 114, 182, 0.35)",
      "0 8px 32px 0 rgba(244, 114, 182, 0.12)",
    ],
    transition: {
      duration: 1.2,
      ease: "easeInOut",
    },
  },
};


