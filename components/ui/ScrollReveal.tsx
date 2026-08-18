"use client";

import { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  animation?: "fade-up" | "fade-in" | "scale-in";
}

export default function ScrollReveal({
  children,
  delay = 0,
  className = "",
  animation = "fade-up",
}: ScrollRevealProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    const current = ref.current;
    if (current) observer.observe(current);

    return () => {
      if (current) observer.unobserve(current);
    };
  }, []);

  const animationClasses: Record<string, string> = {
    "fade-up": "animate-fade-up",
    "fade-in": "animate-fade-in",
    "scale-in": "animate-scale-in",
  };

  return (
    <div
      ref={ref}
      className={`${className}`}
      style={{
        opacity: isVisible ? undefined : 0,
        animation: isVisible
          ? `${animation} 0.9s cubic-bezier(0.33, 1, 0.68, 1) ${delay}ms both`
          : "none",
      }}
    >
      {children}
    </div>
  );
}
