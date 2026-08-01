"use client";

/**
 * GlobalMusicPlayer.tsx
 *
 * A premium, Apple-inspired floating music control that:
 * - Lives ONCE in the root layout (never remounted on page changes)
 * - Uses a module-level audio singleton (never creates duplicate audio elements)
 * - Fades in/out on toggle
 * - Persists user preference in localStorage
 * - Shows animated equalizer bars when playing, static icon when paused
 * - Is fully keyboard-accessible with ARIA labels and visible focus ring
 * - Respects prefers-reduced-motion for icon animations
 */

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  MUSIC_STORAGE_KEY,
  MUSIC_VOLUME,
  fadeIn,
  fadeOut,
  getAudioInstance,
} from "@/lib/music";

// ─── Context ──────────────────────────────────────────────────────────────────

interface MusicContextValue {
  isPlaying: boolean;
  toggle: () => void;
}

const MusicContext = createContext<MusicContextValue>({
  isPlaying: false,
  toggle: () => {},
});

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const useMusicPlayer = () => useContext(MusicContext);

// ─── Equalizer Animation ──────────────────────────────────────────────────────

/**
 * Animated equalizer bars — rendered only when music is playing.
 * Each bar has a staggered CSS animation.
 * Reduced-motion users get static bars.
 */
const EqualizerBars: React.FC = () => (
  <span
    className="music-eq"
    aria-hidden="true"
    role="presentation"
  >
    <span className="music-eq__bar music-eq__bar--1" />
    <span className="music-eq__bar music-eq__bar--2" />
    <span className="music-eq__bar music-eq__bar--3" />
    <span className="music-eq__bar music-eq__bar--4" />
  </span>
);

// ─── Music Note Icon (static) ─────────────────────────────────────────────────

const MusicNoteIcon: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-5 h-5"
  >
    <path d="M9 3v10.55A4 4 0 1 0 11 17V7h4V3H9z" />
  </svg>
);

// ─── Main Player Component ────────────────────────────────────────────────────

export const GlobalMusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const isTogglingRef = useRef(false); // debounce rapid clicks

  // ── Mount guard (prevents SSR hydration mismatch) ─────────────────────────
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // ── Restore user preference on mount ─────────────────────────────────────
  useEffect(() => {
    if (!isMounted) return;

    const audio = getAudioInstance();
    if (!audio) return;

    const stored = localStorage.getItem(MUSIC_STORAGE_KEY);
    if (stored === "true") {
      // Attempt to resume (may be blocked by browser until first interaction)
      fadeIn(audio)
        .then(() => {
          if (audio.paused === false) setIsPlaying(true);
        })
        .catch(() => {
          // Silently ignore if browser blocks autoplay before interaction
        });
    }
  }, [isMounted]);

  // ── Toggle handler ────────────────────────────────────────────────────────
  const toggle = useCallback(async () => {
    if (isTogglingRef.current) return;
    isTogglingRef.current = true;

    const audio = getAudioInstance();
    if (!audio) {
      isTogglingRef.current = false;
      return;
    }

    if (isPlaying) {
      await fadeOut(audio);
      setIsPlaying(false);
      localStorage.setItem(MUSIC_STORAGE_KEY, "false");
    } else {
      // Set volume to target before fade-in resets it
      audio.volume = 0;
      await fadeIn(audio);
      // Only mark as playing if audio actually started
      if (!audio.paused) {
        setIsPlaying(true);
        audio.volume = MUSIC_VOLUME;
        localStorage.setItem(MUSIC_STORAGE_KEY, "true");
      }
    }

    isTogglingRef.current = false;
  }, [isPlaying]);

  // ── Keyboard: Space / Enter triggers toggle ───────────────────────────────
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        toggle();
      }
    },
    [toggle]
  );

  // Don't render anything on server
  if (!isMounted) return null;

  return (
    <MusicContext.Provider value={{ isPlaying, toggle }}>
      <button
        id="global-music-player"
        type="button"
        onClick={toggle}
        onKeyDown={handleKeyDown}
        onPointerDown={() => setIsPressed(true)}
        onPointerUp={() => setIsPressed(false)}
        onPointerLeave={() => setIsPressed(false)}
        aria-label={
          isPlaying
            ? "Pause background music"
            : "Play background music"
        }
        aria-pressed={isPlaying}
        className={[
          // ── Position: top-right desktop, bottom-right mobile ──
          "fixed z-50",
          "top-5 right-5",          // desktop
          "max-sm:top-auto max-sm:bottom-6 max-sm:right-4", // mobile override

          // ── Size & Shape ──
          "w-12 h-12 rounded-full",

          // ── Glassmorphism ──
          "music-player-glass",

          // ── Layout ──
          "flex items-center justify-center",

          // ── Colour: pinkish-rose primary palette ──
          "text-pink-500",

          // ── Hover ──
          "hover:scale-110 hover:shadow-[0_0_24px_rgba(244,114,182,0.45)]",

          // ── Press spring ──
          isPressed ? "scale-90" : "",

          // ── Focus ring (keyboard accessibility) ──
          "focus:outline-none focus-visible:ring-4 focus-visible:ring-pink-300/70 focus-visible:ring-offset-2",

          // ── Cursor ──
          "cursor-pointer",

          // ── Smooth transitions ──
          "transition-all duration-200 ease-out",

          // ── Playing glow ──
          isPlaying
            ? "shadow-[0_0_20px_rgba(244,114,182,0.4)] border-pink-300/70"
            : "border-white/40",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {isPlaying ? <EqualizerBars /> : <MusicNoteIcon />}
      </button>
    </MusicContext.Provider>
  );
};
