"use client";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useEffect, useRef, useState } from "react";

const steps = [
  {
    number: "01",
    title: "Discover",
    description: "Explore available projects.",
  },
  {
    number: "02",
    title: "Consult",
    description: "Speak with an investment advisor.",
  },
  {
    number: "03",
    title: "Verify",
    description: "Review project and legal documentation.",
  },
  {
    number: "04",
    title: "Invest",
    description: "Complete the booking and investment process.",
  },
  {
    number: "05",
    title: "Own",
    description: "Receive ownership documentation and updates.",
  },
];

export default function InvestmentJourney() {
  const [progress, setProgress] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Animate progress
          let start = 0;
          const duration = 2000;
          const startTime = performance.now();

          const animate = (time: number) => {
            const elapsed = time - startTime;
            const p = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setProgress(eased * 100);
            if (p < 1) requestAnimationFrame(animate);
          };

          requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    const current = sectionRef.current;
    if (current) observer.observe(current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section-padding bg-background" ref={sectionRef}>
      <Container>
        <ScrollReveal>
          <SectionHeading
            label="HOW IT WORKS"
            title="From Opportunity to Ownership"
            align="center"
          />
        </ScrollReveal>

        {/* Desktop: horizontal timeline */}
        <div className="mt-16 hidden md:block">
          {/* Progress line */}
          <div className="relative mb-12">
            <div className="h-[2px] bg-border" />
            <div
              className="absolute top-0 left-0 h-[2px] bg-secondary transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
            {/* Dots */}
            <div className="absolute top-0 left-0 right-0 flex justify-between -translate-y-1/2">
              {steps.map((step, i) => {
                const dotProgress = (i / (steps.length - 1)) * 100;
                const isActive = progress >= dotProgress;
                return (
                  <div
                    key={step.number}
                    className={`w-3 h-3 rounded-full border-2 transition-all duration-500 ${
                      isActive
                        ? "bg-secondary border-secondary scale-125"
                        : "bg-surface border-border"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Step cards */}
          <div className="grid grid-cols-5 gap-6">
            {steps.map((step, index) => (
              <ScrollReveal key={step.number} delay={index * 120}>
                <div className="text-center">
                  <span className="text-3xl font-heading font-bold text-secondary/40">
                    {step.number}
                  </span>
                  <h3 className="font-heading text-xl font-semibold text-foreground mt-2 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-foreground-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Mobile: vertical timeline */}
        <div className="mt-12 md:hidden">
          <div className="relative pl-8 border-l-2 border-border space-y-10">
            {steps.map((step, index) => (
              <ScrollReveal key={step.number} delay={index * 80}>
                <div className="relative">
                  {/* Dot */}
                  <div className="absolute -left-[calc(2rem+5px)] top-1 w-3 h-3 rounded-full bg-secondary border-2 border-secondary" />
                  <span className="text-2xl font-heading font-bold text-secondary/40">
                    {step.number}
                  </span>
                  <h3 className="font-heading text-lg font-semibold text-foreground mt-1 mb-1">
                    {step.title}
                  </h3>
                  <p className="text-sm text-foreground-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
