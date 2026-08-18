"use client";

import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useEffect, useRef, useState } from "react";

const phases = [
  { label: "Planning", completed: true },
  { label: "Development", completed: true },
  { label: "Construction", completed: false },
  { label: "Completion", completed: false },
  { label: "Handover", completed: false },
];

export default function ProjectProgress() {
  const [barWidth, setBarWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Animate to 82%
          setTimeout(() => setBarWidth(82), 200);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    const current = ref.current;
    if (current) observer.observe(current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section-padding bg-background" id="progress" ref={ref}>
      <Container>
        <ScrollReveal>
          <SectionHeading
            label="PROJECT UPDATES"
            title="Watch Your Investment Take Shape"
            subtitle="Track the progress of our flagship projects in real time."
          />
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Project image */}
          <ScrollReveal animation="fade-in">
            <div className="relative h-[300px] lg:h-full lg:min-h-[450px] overflow-hidden">
              <Image
                src="/images/project-building.png"
                alt="Milon Grand Residence construction progress"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute top-4 left-4 bg-primary/90 text-white text-xs font-body font-medium px-3 py-1.5 tracking-wide">
                UNDER CONSTRUCTION
              </div>
            </div>
          </ScrollReveal>

          {/* Progress info */}
          <ScrollReveal delay={200}>
            <div className="flex flex-col justify-center">
              <span className="text-xs font-body font-semibold tracking-[0.2em] text-secondary uppercase">
                FLAGSHIP PROJECT
              </span>
              <h3 className="font-heading text-3xl lg:text-4xl font-semibold text-foreground mt-3 mb-6">
                Milon Grand Residence
              </h3>

              {/* Progress bar */}
              <div className="mb-6">
                <div className="flex justify-between items-end mb-3">
                  <span className="text-sm text-foreground-muted font-body">
                    Construction Progress
                  </span>
                  <span className="text-2xl font-heading font-bold text-primary">
                    {barWidth}%
                  </span>
                </div>
                <div className="h-2 bg-border overflow-hidden">
                  <div
                    className="h-full bg-secondary transition-all duration-[2000ms] ease-out"
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
              </div>

              {/* Phase indicators */}
              <div className="flex gap-1 mb-8">
                {phases.map((phase) => (
                  <div key={phase.label} className="flex-1 text-center">
                    <div
                      className={`h-1 mb-2 ${
                        phase.completed ? "bg-primary" : "bg-border"
                      }`}
                    />
                    <span
                      className={`text-xs font-body ${
                        phase.completed
                          ? "text-foreground font-medium"
                          : "text-foreground-muted"
                      }`}
                    >
                      {phase.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Details */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 bg-surface-muted border border-border/50">
                  <span className="text-xs text-foreground-muted uppercase tracking-wider block mb-1">
                    Location
                  </span>
                  <span className="text-sm text-foreground font-medium">
                    Purbachal, Dhaka
                  </span>
                </div>
                <div className="p-4 bg-surface-muted border border-border/50">
                  <span className="text-xs text-foreground-muted uppercase tracking-wider block mb-1">
                    Last Updated
                  </span>
                  <span className="text-sm text-foreground font-medium">
                    August 2026
                  </span>
                </div>
              </div>

              <a
                href="#"
                className="inline-flex items-center gap-2 text-sm text-secondary font-body font-medium transition-all duration-300 hover:gap-3"
              >
                View Full Project Progress
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
