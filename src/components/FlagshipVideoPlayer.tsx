"use client";

import { useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

type FlagshipVideoPlayerProps = {
  src: string;
  label?: string;
  autoPlay?: boolean;
  className?: string;
};

/**
 * Clean vertical (9:16) teaser frame with minimal floating controls.
 * Keeps the focus on the flagship event rather than browser chrome.
 */
export function FlagshipVideoPlayer({
  src,
  label = "Official Announcement",
  autoPlay = true,
  className = "",
}: FlagshipVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(autoPlay);

  function toggleMute() {
    const v = videoRef.current;
    if (!v) return;
    const next = !muted;
    v.muted = next;
    setMuted(next);
    if (!next && v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    }
  }

  function togglePlay() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  }

  return (
    <div className={`relative mx-auto w-full max-w-[320px] ${className}`}>
      {/* Subtle architectural corner ticks */}
      <span
        className="pointer-events-none absolute -top-2.5 -left-2.5 h-5 w-5 border-l border-t border-gold-light/45"
        aria-hidden
      />
      <span
        className="pointer-events-none absolute -top-2.5 -right-2.5 h-5 w-5 border-r border-t border-gold-light/45"
        aria-hidden
      />
      <span
        className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-5 w-5 border-l border-b border-gold-light/45"
        aria-hidden
      />
      <span
        className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-5 w-5 border-r border-b border-gold-light/45"
        aria-hidden
      />

      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[6px] border border-white/15 bg-black/50 shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
        <video
          ref={videoRef}
          src={src}
          autoPlay={autoPlay}
          muted={muted}
          loop
          playsInline
          preload="metadata"
          onClick={togglePlay}
          aria-label={label}
          className="h-full w-full cursor-pointer object-cover"
        />

        {/* Soft bottom gradient for control legibility */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
          aria-hidden
        />

        {/* Minimal floating controls */}
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
          <span className="mono-label text-[10px] tracking-widest text-white/80">
            {label}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Pause teaser" : "Play teaser"}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-midnight/70 text-white backdrop-blur-md transition-colors hover:border-gold-light/60 hover:bg-royal"
            >
              {playing ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5 translate-x-[1px]" />
              )}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Unmute teaser" : "Mute teaser"}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-midnight/70 text-white backdrop-blur-md transition-colors hover:border-gold-light/60 hover:bg-royal"
            >
              {muted ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
