"use client";

import { useState } from "react";

interface VideoGalleryProps {
  videos: { youtubeId: string; title: string }[];
}

/** Extracts a YouTube video ID from various URL formats or returns the input if already an ID */
function extractYouTubeId(input: string): string {
  // Already a plain ID (11 chars, no special URL chars)
  if (/^[a-zA-Z0-9_-]{11}$/.test(input)) return input;
  try {
    const url = new URL(input);
    if (url.hostname.includes("youtu.be")) return url.pathname.slice(1);
    return url.searchParams.get("v") || input;
  } catch {
    return input;
  }
}

export default function VideoGallery({ videos }: VideoGalleryProps) {
  const [activeVideo, setActiveVideo] = useState<number | null>(null);

  if (videos.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
      {videos.map((video, i) => {
        const videoId = extractYouTubeId(video.youtubeId);
        const isActive = activeVideo === i;

        return (
          <div
            key={i}
            className="group relative bg-black overflow-hidden border border-border/30 hover:border-secondary/40 transition-all duration-500"
          >
            {/* Aspect ratio container */}
            <div className="relative aspect-video w-full">
              {isActive ? (
                /* Embedded YouTube player */
                <iframe
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                  style={{ border: "none" }}
                />
              ) : (
                /* Thumbnail with play button */
                <button
                  onClick={() => setActiveVideo(i)}
                  className="absolute inset-0 w-full h-full cursor-pointer"
                  aria-label={`Play video: ${video.title}`}
                >
                  {/* YouTube thumbnail */}
                  <img
                    src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
                    alt={video.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-500" />

                  {/* Play button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-16 h-16 sm:w-18 sm:h-18 flex items-center justify-center">
                      {/* Outer ring pulse */}
                      <div className="absolute inset-0 rounded-full border-2 border-white/30 group-hover:border-white/50 transition-all duration-500 group-hover:scale-110" />
                      {/* Inner circle */}
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-all duration-500 group-hover:scale-105">
                        <svg
                          className="w-6 h-6 sm:w-7 sm:h-7 text-white ml-1"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Duration badge (decorative) */}
                  <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs font-body px-2 py-1 tracking-wide">
                    VIDEO
                  </div>
                </button>
              )}
            </div>

            {/* Title */}
            <div className="p-4 bg-surface">
              <h4 className="font-body text-sm font-medium text-foreground truncate">
                {video.title}
              </h4>
            </div>
          </div>
        );
      })}
    </div>
  );
}
