/**
 * music.ts
 * Central constants and singleton audio manager for the global music system.
 * The audio element is created ONCE and reused across all page navigations.
 */

// ─── Constants ────────────────────────────────────────────────────────────────

/** Path to the background music file (relative to /public) */
export const MUSIC_FILE = "/music/our_love.mp3";

/** Default playback volume (0–1). 30% feels warm without being intrusive. */
export const MUSIC_VOLUME = 0.3;

/** localStorage key used to persist the user's music preference. */
export const MUSIC_STORAGE_KEY = "girlfriend_day_music_enabled";

// ─── Fade Durations ───────────────────────────────────────────────────────────

/** Duration (ms) to fade IN from 0 → MUSIC_VOLUME */
export const FADE_IN_DURATION_MS = 800;

/** Duration (ms) to fade OUT from MUSIC_VOLUME → 0 before pausing */
export const FADE_OUT_DURATION_MS = 500;

// ─── Audio Singleton ──────────────────────────────────────────────────────────

/**
 * Module-level audio instance.
 * Lives outside React so it survives page navigation and is never recreated.
 * Only instantiated in browser environments.
 */
let _audioInstance: HTMLAudioElement | null = null;

/**
 * Returns the shared HTMLAudioElement, creating it once if needed.
 * Safe to call on every render — always returns the same instance.
 */
export function getAudioInstance(): HTMLAudioElement | null {
  if (typeof window === "undefined") return null; // SSR guard

  if (!_audioInstance) {
    _audioInstance = new Audio(MUSIC_FILE);
    _audioInstance.loop = true;
    _audioInstance.preload = "auto";
    _audioInstance.volume = 0; // start silent; fade-in handles volume
  }

  return _audioInstance;
}

// ─── Fade Helpers ─────────────────────────────────────────────────────────────

let _fadeIntervalId: ReturnType<typeof setInterval> | null = null;

/** Clears any in-progress fade interval to prevent overlapping fades. */
function clearFade() {
  if (_fadeIntervalId !== null) {
    clearInterval(_fadeIntervalId);
    _fadeIntervalId = null;
  }
}

/**
 * Fades the audio volume from 0 → MUSIC_VOLUME over FADE_IN_DURATION_MS.
 * Starts playback immediately (required before the first tick).
 */
export async function fadeIn(audio: HTMLAudioElement): Promise<void> {
  clearFade();
  audio.volume = 0;

  try {
    await audio.play();
  } catch {
    // Browser blocked autoplay — fail silently
    return;
  }

  const steps = 40;
  const intervalMs = FADE_IN_DURATION_MS / steps;
  const volumeStep = MUSIC_VOLUME / steps;
  let currentStep = 0;

  _fadeIntervalId = setInterval(() => {
    currentStep++;
    audio.volume = Math.min(MUSIC_VOLUME, volumeStep * currentStep);

    if (currentStep >= steps) {
      clearFade();
    }
  }, intervalMs);
}

/**
 * Fades the audio volume from current → 0 over FADE_OUT_DURATION_MS,
 * then pauses the track.
 */
export function fadeOut(audio: HTMLAudioElement): Promise<void> {
  return new Promise((resolve) => {
    clearFade();

    const startVolume = audio.volume;
    if (startVolume === 0) {
      audio.pause();
      resolve();
      return;
    }

    const steps = 40;
    const intervalMs = FADE_OUT_DURATION_MS / steps;
    const volumeStep = startVolume / steps;
    let currentStep = 0;

    _fadeIntervalId = setInterval(() => {
      currentStep++;
      audio.volume = Math.max(0, startVolume - volumeStep * currentStep);

      if (currentStep >= steps) {
        clearFade();
        audio.pause();
        resolve();
      }
    }, intervalMs);
  });
}
