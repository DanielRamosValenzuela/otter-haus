"use client";

import { useState, type ReactNode } from "react";
import { Play } from "lucide-react";

/** Click-to-load YouTube embed: no third-party JS until the user presses play. */
export function YoutubeFacade({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        className="size-full"
        style={{ border: 0 }}
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        title={title}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label="Reproducir video"
      className="scrim-scope group relative block size-full focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold-500"
    >
      {children}
      <span className="absolute inset-0 flex items-center justify-center bg-scrim/30 transition-colors group-hover:bg-scrim/10">
        <span className="flex size-16 items-center justify-center rounded-full bg-ink-900/80 text-gold-500 ring-1 ring-cream-50/30 transition-transform group-hover:scale-105">
          <Play className="size-7 translate-x-0.5 fill-current" aria-hidden />
        </span>
      </span>
    </button>
  );
}
