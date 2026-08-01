"use client";

import React, { useEffect, useState, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";

export interface AmbientAudioPlayerProps {
  audioSrc?: string;
}

/**
 * AmbientAudioPlayer checks localStorage for 'girlfriend_day_music_enabled' preference.
 * If music was previously enabled by the user, it plays seamlessly.
 */
export const AmbientAudioPlayer: React.FC<AmbientAudioPlayerProps> = ({
  audioSrc = "/music/ambient.mp3",
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [hasAudioFile, setHasAudioFile] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Check if music was enabled in localStorage
    const musicPref = localStorage.getItem("girlfriend_day_music_enabled");
    const enabled = musicPref === "true";

    if (enabled && audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, []);

  const toggleAudio = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      localStorage.setItem("girlfriend_day_music_enabled", "false");
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          localStorage.setItem("girlfriend_day_music_enabled", "true");
        })
        .catch(() => setIsPlaying(false));
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <audio
        ref={audioRef}
        src={audioSrc}
        loop
        preload="none"
        onCanPlay={() => setHasAudioFile(true)}
      />
      {hasAudioFile && (
        <button
          onClick={toggleAudio}
          aria-label={isPlaying ? "Mute background music" : "Play background music"}
          className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-romantic-text/70 hover:text-primary hover:bg-white/80 transition-all shadow-sm border border-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/40 cursor-pointer"
        >
          {isPlaying ? (
            <Volume2 className="w-4 h-4 text-primary animate-pulse" />
          ) : (
            <VolumeX className="w-4 h-4" />
          )}
        </button>
      )}
    </div>
  );
};
