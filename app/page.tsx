"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Lock, Eye, EyeOff } from "lucide-react";

import { FloatingBackgroundWrapper } from "@/components/ui/FloatingBackgroundWrapper";
import { FloatingHeartsBackground } from "@/components/ui/FloatingHeartsBackground";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { validatePassword } from "@/lib/auth";
import {
  fadeInUpVariants,
  shakeVariants,
  heartBeatVariants,
  heartPulseVariants,
  glowCardVariants,
  screenFadeOutVariants,
  romanticEase,
} from "@/lib/animations";

export default function PasswordScreen() {
  const router = useRouter();

  // State Management
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  // Success sequence phase states
  const [successPhase, setSuccessPhase] = useState<"idle" | "pulse" | "glow" | "brighten" | "fadeOut">("idle");

  const inputRef = useRef<HTMLInputElement>(null);

  // Autofocus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Keyboard accessibility: ESC key clears input
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setPassword("");
      setIsError(false);
    }
  };

  // Form submit & validation handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading || isSuccess || !password.trim()) return;

    setIsLoading(true);
    setIsError(false);

    // Simulate 1-second validation delay
    setTimeout(() => {
      const isValid = validatePassword(password);

      if (!isValid) {
        setIsLoading(false);
        setIsError(true);
      } else {
        // Trigger Cinematic 5-Stage Success Sequence (~1.5s total)
        setIsLoading(false);
        setIsSuccess(true);
        setSuccessPhase("pulse");

        // Stage 2: Card Glows Softly
        setTimeout(() => {
          setSuccessPhase("glow");
        }, 350);

        // Stage 3: Background Slightly Brightens
        setTimeout(() => {
          setSuccessPhase("brighten");
        }, 700);

        // Stage 4: Everything Fades Smoothly out
        setTimeout(() => {
          setSuccessPhase("fadeOut");
        }, 1100);

        // Stage 5: Navigate to /welcome
        setTimeout(() => {
          router.push("/welcome");
        }, 1600);
      }
    }, 1000);
  };

  return (
    <FloatingBackgroundWrapper showOrbs={true}>
      {/* Slow floating decorative hearts & sparkles */}
      <FloatingHeartsBackground />

      {/* Background Brighten Overlay during success transition */}
      <motion.div
        animate={{
          opacity: successPhase === "brighten" || successPhase === "fadeOut" ? 0.35 : 0,
        }}
        transition={{ duration: 0.6, ease: romanticEase }}
        className="fixed inset-0 bg-white pointer-events-none z-10"
      />

      {/* Screen Container & Fade-Out Animation */}
      <motion.main
        variants={screenFadeOutVariants}
        animate={successPhase === "fadeOut" ? "fadeOut" : "visible"}
        className="relative z-20 min-h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-8"
      >
        <div className="w-full max-w-md mx-auto">
          {/* Main Glassmorphism Card with Framer Motion Shake & Glow */}
          <motion.div
            variants={shakeVariants}
            animate={isError ? "shake" : "idle"}
            onAnimationComplete={() => setIsError(false)}
          >
            <Card
              glass={true}
              padding="lg"
              hoverEffect={false}
              className="text-center shadow-glass transition-shadow duration-500"
              style={
                successPhase === "glow" || successPhase === "brighten" || successPhase === "fadeOut"
                  ? {
                      boxShadow: "0 0 60px 20px rgba(244, 114, 182, 0.45), 0 0 90px 40px rgba(251, 207, 232, 0.35)",
                      borderColor: "rgba(244, 114, 182, 0.8)",
                    }
                  : undefined
              }
            >
              {/* Top Animated Heart Icon */}
              <div className="flex justify-center mb-4">
                <motion.div
                  variants={heartPulseVariants}
                  animate={isSuccess ? "pulse" : "idle"}
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  className="w-14 h-14 rounded-full bg-secondary/40 border border-secondary flex items-center justify-center shadow-sm cursor-pointer"
                >
                  <Heart className="w-7 h-7 text-primary fill-primary/30" />
                </motion.div>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-heading text-romantic-text font-bold mb-3 tracking-wide">
                A Little Surprise Awaits ❤️
              </h1>

              {/* Subtitle */}
              <p className="text-xs sm:text-sm text-romantic-muted font-light leading-relaxed mb-8 whitespace-pre-line">
                {`This website was made for one very special person.\n\nIf you're reading this...\nit's probably meant for you.`}
              </p>

              {/* Password Form */}
              <form onSubmit={handleSubmit} className="space-y-5 text-left" noValidate>
                <div className="space-y-1.5">
                  <label htmlFor="password-input" className="sr-only">
                    Secret Password
                  </label>
                  <div className="relative flex items-center">
                    {/* Left Lock Icon */}
                    <div className="absolute left-4 text-romantic-muted/70 pointer-events-none flex items-center justify-center">
                      <Lock className="w-4 h-4" />
                    </div>

                    {/* Input Field */}
                    <input
                      ref={inputRef}
                      id="password-input"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (isError) setIsError(false);
                      }}
                      onKeyDown={handleKeyDown}
                      placeholder="Enter the secret password"
                      disabled={isLoading || isSuccess}
                      aria-label="Secret password input"
                      aria-invalid={isError ? "true" : "false"}
                      aria-describedby={isError ? "password-error" : undefined}
                      className="w-full pl-11 pr-11 py-3.5 text-sm bg-white/70 text-romantic-text placeholder:text-romantic-muted/50 rounded-full border border-secondary/60 focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all outline-none disabled:opacity-60 shadow-inner font-body"
                    />

                    {/* Right Eye Toggle Icon */}
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={isLoading || isSuccess}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-4 text-romantic-muted/60 hover:text-primary transition-colors focus:outline-none"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Animated Error Message */}
                <AnimatePresence mode="wait">
                  {isError && (
                    <motion.div
                      id="password-error"
                      role="alert"
                      variants={fadeInUpVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="p-3 rounded-2xl bg-primary/10 border border-primary/30 text-center"
                    >
                      <p className="text-xs sm:text-sm text-primary font-medium">
                        Hmm... Only my favorite person knows the password ❤️
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit Button */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isLoading || isSuccess || !password.trim()}
                  className="w-full shadow-soft hover:shadow-glow text-sm font-semibold tracking-wider transition-all"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <motion.span
                        variants={heartBeatVariants}
                        animate="animate"
                        className="inline-flex"
                      >
                        <Heart className="w-4 h-4 fill-white text-white" />
                      </motion.span>
                      <span>Checking...</span>
                    </span>
                  ) : (
                    "Unlock My Heart ❤️"
                  )}
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </motion.main>
    </FloatingBackgroundWrapper>
  );
}
