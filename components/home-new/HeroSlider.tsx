"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

import { useLanguage } from "@/context/LanguageContext";

export default function HeroSlider() {
  const { t } = useLanguage();

  const slides = [
    {
      image: "/images/hero-1.png",
      label: t.hero.slide1.label,
      headline: t.hero.slide1.headline,
      description: t.hero.slide1.description,
      cta: { text: t.hero.slide1.cta, href: "#projects" },
      ctaSecondary: { text: t.hero.slide1.ctaSecondary, href: "#contact" },
    },
    {
      image: "/images/hero-2.png",
      label: t.hero.slide2.label,
      headline: t.hero.slide2.headline,
      description: t.hero.slide2.description,
      cta: { text: t.hero.slide2.cta, href: "#land-shares" },
    },
    {
      image: "/images/hero-3.png",
      label: t.hero.slide3.label,
      headline: t.hero.slide3.headline,
      description: t.hero.slide3.description,
      cta: { text: t.hero.slide3.cta, href: "#hotel-shares" },
    },
    {
      image: "/images/hero-4.png",
      label: t.hero.slide4.label,
      headline: t.hero.slide4.headline,
      description: t.hero.slide4.description,
      cta: { text: t.hero.slide4.cta, href: "#about" },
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

  useEffect(() => {
    if (isPaused) return;
    intervalRef.current = setInterval(next, 6000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [next, isPaused]);

  return (
    <section
      id="home"
      className="relative w-full min-h-[90vh] h-[100svh] bg-white overflow-hidden flex items-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="w-full max-w-[1440px] mx-auto h-full flex flex-col lg:flex-row relative z-10">

        {/* Left Content Area */}
        <div className="w-full lg:w-5/12 h-full flex flex-col justify-center px-6 sm:px-12 lg:px-20 pt-24 lg:pt-0 pb-12 lg:pb-0 z-20 bg-white">
          <div className="relative h-[400px] w-full flex flex-col justify-center">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 flex flex-col justify-center transition-all duration-1000 ease-in-out ${index === current
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 translate-y-8 pointer-events-none"
                  }`}
              >
                <span className="inline-block text-xs font-semibold tracking-widest text-[#D4AF37] mb-4 uppercase">
                  {slide.label}
                </span>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading text-[#1E293B] leading-[1.1] mb-6">
                  {slide.headline}
                </h1>

                <p className="text-[#64748B] text-base sm:text-lg leading-relaxed mb-8 max-w-md">
                  {slide.description}
                </p>

                <div className="flex flex-wrap gap-4 items-center mt-auto lg:mt-0">
                  <Link
                    href={slide.cta.href}
                    className="inline-flex items-center justify-center px-8 py-3.5 bg-[#1E293B] text-[#FFFFFF] font-medium hover:bg-[#334155] transition-colors duration-300 rounded-sm"
                  >
                    {slide.cta.text}
                  </Link>
                  {slide.ctaSecondary && (
                    <Link
                      href={slide.ctaSecondary.href}
                      className="inline-flex items-center justify-center px-8 py-3.5 bg-transparent border border-[#1E293B] text-[#1E293B] font-medium hover:bg-[#F8F9FA] transition-colors duration-300 rounded-sm"
                    >
                      {slide.ctaSecondary.text}
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="mt-12 flex items-center gap-6">
            <div className="flex gap-2">
              <button
                onClick={prev}
                className="w-12 h-12 flex items-center justify-center border border-[#E2E8F0] text-[#1E293B] hover:bg-[#F8F9FA] transition-colors rounded-full"
                aria-label="Previous slide"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
              </button>
              <button
                onClick={next}
                className="w-12 h-12 flex items-center justify-center border border-[#E2E8F0] text-[#1E293B] hover:bg-[#F8F9FA] transition-colors rounded-full"
                aria-label="Next slide"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-[#1E293B] tabular-nums">
                0{current + 1}
              </span>
              <div className="w-16 h-[2px] bg-[#E2E8F0] overflow-hidden">
                <div
                  className="h-full bg-[#D4AF37] transition-all duration-500"
                  style={{ width: `${((current + 1) / total) * 100}%` }}
                />
              </div>
              <span className="text-sm font-medium text-[#94A3B8] tabular-nums">
                0{total}
              </span>
            </div>
          </div>
        </div>

        {/* Right Image Area */}
        <div className="w-full lg:w-7/12 h-[50vh] lg:h-full relative overflow-hidden bg-[#F8F9FA]">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === current ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
            >
              <Image
                src={slide.image}
                alt={slide.headline}
                fill
                className="object-cover"
                priority={index === 0}
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
              <div className="absolute inset-0 bg-black/10 mix-blend-multiply" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
