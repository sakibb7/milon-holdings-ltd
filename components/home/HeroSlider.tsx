"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";

import { useLanguage } from "@/context/LanguageContext";

export default function HeroSlider() {
  const { t, localePath } = useLanguage();

  const slides = [
    {
      image: "/images/hero-building.png",
      label: t.hero.slide1.label,
      headline: t.hero.slide1.headline,
      description: t.hero.slide1.description,
      cta: { text: t.hero.slide1.cta, href: localePath("/projects") },
      ctaSecondary: { text: t.hero.slide1.ctaSecondary, href: localePath("/contact") },
    },
    {
      image: "/images/pushpodhara.jpg",
      label: t.hero.slide2.label,
      headline: t.hero.slide2.headline,
      description: t.hero.slide2.description,
      cta: { text: t.hero.slide2.cta, href: localePath("/project/pushpodhara") },
    },
    {
      image: "/images/western-valley.jpg",
      label: t.hero.slide3.label,
      headline: t.hero.slide3.headline,
      description: t.hero.slide3.description,
      cta: { text: t.hero.slide3.cta, href: localePath("/project/dhaka-western-valley") },
    },
    {
      image: "/images/bay-icon-kolatoli.jpeg",
      label: t.hero.slide4.label,
      headline: t.hero.slide4.headline,
      description: t.hero.slide4.description,
      cta: { text: t.hero.slide4.cta, href: localePath("/project/bay-icon-kolatoli") },
    },
    {
      image: "/images/bay-icon-sugandha.png",
      label: t.hero.slide5.label,
      headline: t.hero.slide5.headline,
      description: t.hero.slide5.description,
      cta: { text: t.hero.slide5.cta, href: localePath("/project/bay-icon-sugandha") },
    },
  ];
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = slides.length;

  const goToSlide = useCallback(
    (index: number) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setCurrent(index);
      setTimeout(() => setIsTransitioning(false), 900);
    },
    [isTransitioning]
  );

  const next = useCallback(() => {
    goToSlide((current + 1) % total);
  }, [current, total, goToSlide]);

  const prev = useCallback(() => {
    goToSlide((current - 1 + total) % total);
  }, [current, total, goToSlide]);

  // Autoplay
  useEffect(() => {
    if (isPaused) return;
    intervalRef.current = setInterval(next, 6000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [next, isPaused]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [next, prev]);

  return (
    <section
      id="home"
      className="relative w-full min-h-[90vh] h-[100svh] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Hero image slider"
      role="region"
    >
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-[1200ms] ease-out ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          aria-hidden={index !== current}
        >
          {/* Image with Ken Burns */}
          <div
            className="absolute inset-0"
            style={{
              animation:
                index === current ? "ken-burns 7s ease-out forwards" : "none",
            }}
          >
            <Image
              src={slide.image}
              alt={slide.headline}
              fill
              className="object-cover"
              priority={index === 0}
              sizes="100vw"
            />
          </div>

          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70 z-[1]" />

          {/* Grain overlay */}
          <div className="absolute inset-0 grain-overlay z-[2]" />

          {/* Content */}
          <div className="relative z-10 h-full flex items-center">
            <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
              <div className="max-w-3xl">
                {/* Label */}
                <span
                  className="inline-block text-xs font-body font-semibold tracking-[0.25em] uppercase text-secondary mb-6"
                  style={{
                    opacity: index === current ? 1 : 0,
                    transform:
                      index === current
                        ? "translateY(0)"
                        : "translateY(20px)",
                    transition:
                      "opacity 0.8s ease 0.3s, transform 0.8s ease 0.3s",
                  }}
                >
                  {slide.label}
                </span>

                {/* Headline */}
                <h1
                  className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.1] mb-6"
                  style={{
                    opacity: index === current ? 1 : 0,
                    transform:
                      index === current
                        ? "translateY(0)"
                        : "translateY(30px)",
                    transition:
                      "opacity 0.8s ease 0.5s, transform 0.8s ease 0.5s",
                  }}
                >
                  {slide.headline}
                </h1>

                {/* Description */}
                <p
                  className="text-base sm:text-lg text-white/70 max-w-xl leading-relaxed mb-8"
                  style={{
                    opacity: index === current ? 1 : 0,
                    transform:
                      index === current
                        ? "translateY(0)"
                        : "translateY(20px)",
                    transition:
                      "opacity 0.8s ease 0.7s, transform 0.8s ease 0.7s",
                  }}
                >
                  {slide.description}
                </p>

                {/* CTAs */}
                <div
                  className="flex flex-wrap gap-4"
                  style={{
                    opacity: index === current ? 1 : 0,
                    transform:
                      index === current
                        ? "translateY(0)"
                        : "translateY(20px)",
                    transition:
                      "opacity 0.8s ease 0.9s, transform 0.8s ease 0.9s",
                  }}
                >
                  <Button
                    href={slide.cta.href}
                    variant="secondary"
                    size="large"
                    showArrow
                  >
                    {slide.cta.text}
                  </Button>
                  {slide.ctaSecondary && (
                    <Button
                      href={slide.ctaSecondary.href}
                      variant="outline"
                      size="large"
                      className="!border-white/40 !text-white hover:!bg-white/10"
                    >
                      {slide.ctaSecondary.text}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Bottom controls */}
      <div className="absolute bottom-8 left-0 right-0 z-20">
        <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between">
            {/* Slide counter */}
            <div className="flex items-center gap-4">
              <span className="text-sm font-body font-medium text-white/80 tabular-nums">
                {String(current + 1).padStart(2, "0")}
              </span>
              <div className="w-24 sm:w-32 h-[2px] bg-white/20 overflow-hidden">
                <div
                  className="h-full bg-secondary transition-all duration-500"
                  style={{ width: `${((current + 1) / total) * 100}%` }}
                />
              </div>
              <span className="text-sm font-body font-medium text-white/40 tabular-nums">
                {String(total).padStart(2, "0")}
              </span>
            </div>

            {/* Arrows */}
            <div className="flex items-center gap-3">
              <button
                onClick={prev}
                className="w-10 h-10 sm:w-12 sm:h-12 border border-white/30 flex items-center justify-center text-white/70 hover:text-white hover:border-white/60 transition-all duration-300"
                aria-label="Previous slide"
              >
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 19.5L8.25 12l7.5-7.5"
                  />
                </svg>
              </button>
              <button
                onClick={next}
                className="w-10 h-10 sm:w-12 sm:h-12 border border-white/30 flex items-center justify-center text-white/70 hover:text-white hover:border-white/60 transition-all duration-300"
                aria-label="Next slide"
              >
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8.25 4.5l7.5 7.5-7.5 7.5"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-4 w-full h-[1px] bg-white/10">
            <div
              className="h-full bg-secondary/60"
              style={{
                width: "100%",
                animation: isPaused ? "none" : "progress-fill 6s linear",
                animationIterationCount: 1,
              }}
              key={`${current}-${isPaused}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
