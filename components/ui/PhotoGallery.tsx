"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

interface PhotoGalleryProps {
  photos: { src: string; alt: string }[];
}

export default function PhotoGallery({ photos }: PhotoGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const isOpen = lightboxIndex !== null;

  const close = useCallback(() => setLightboxIndex(null), []);
  const prev = useCallback(
    () =>
      setLightboxIndex((i) =>
        i !== null ? (i - 1 + photos.length) % photos.length : null
      ),
    [photos.length]
  );
  const next = useCallback(
    () =>
      setLightboxIndex((i) =>
        i !== null ? (i + 1) % photos.length : null
      ),
    [photos.length]
  );

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close, prev, next]);

  if (photos.length === 0) return null;

  return (
    <>
      {/* Photo Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {photos.map((photo, i) => (
          <button
            key={i}
            onClick={() => setLightboxIndex(i)}
            className="group relative aspect-[4/3] overflow-hidden bg-surface-muted cursor-pointer border border-border/30 hover:border-secondary/50 transition-all duration-500"
            aria-label={`View photo: ${photo.alt}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/30 transition-colors duration-500 flex items-center justify-center">
              <svg
                className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-all duration-500 scale-75 group-hover:scale-100"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6"
                />
              </svg>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="Photo lightbox"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/95 backdrop-blur-md"
            onClick={close}
            style={{ animation: "fade-in 0.3s ease both" }}
          />

          {/* Counter */}
          <div
            className="absolute top-5 left-1/2 -translate-x-1/2 z-10 text-white/60 text-sm font-body tracking-widest"
            style={{ animation: "fade-in 0.5s ease 0.2s both" }}
          >
            {lightboxIndex! + 1}{" "}
            <span className="text-white/30">/</span> {photos.length}
          </div>

          {/* Close button */}
          <button
            onClick={close}
            className="absolute top-4 right-4 z-10 w-11 h-11 flex items-center justify-center text-white/70 hover:text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all duration-300 rounded-full cursor-pointer"
            aria-label="Close lightbox"
            style={{ animation: "fade-in 0.4s ease 0.1s both" }}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Prev button */}
          <button
            onClick={prev}
            className="absolute left-3 sm:left-6 z-10 w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center text-white/70 hover:text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all duration-300 rounded-full cursor-pointer"
            aria-label="Previous photo"
            style={{ animation: "fade-in 0.4s ease 0.15s both" }}
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>

          {/* Next button */}
          <button
            onClick={next}
            className="absolute right-3 sm:right-6 z-10 w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center text-white/70 hover:text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all duration-300 rounded-full cursor-pointer"
            aria-label="Next photo"
            style={{ animation: "fade-in 0.4s ease 0.15s both" }}
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>

          {/* Image */}
          <div
            className="relative z-[1] w-[90vw] h-[75vh] sm:w-[85vw] sm:h-[80vh] max-w-5xl"
            style={{ animation: "lightbox-zoom-in 0.4s cubic-bezier(0.33, 1, 0.68, 1) both" }}
          >
            <Image
              key={lightboxIndex}
              src={photos[lightboxIndex!].src}
              alt={photos[lightboxIndex!].alt}
              fill
              className="object-contain"
              sizes="90vw"
              priority
            />
          </div>

          {/* Caption */}
          <div
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white/80 text-sm font-body max-w-md text-center px-4"
            style={{ animation: "fade-in 0.5s ease 0.3s both" }}
          >
            {photos[lightboxIndex!].alt}
          </div>
        </div>
      )}
    </>
  );
}
