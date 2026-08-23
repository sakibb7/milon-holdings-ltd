"use client";

import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";
import { useEffect, useRef, useState } from "react";

export default function ProjectProgress() {
  const { t, localePath } = useLanguage();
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
            label={t.projectProgress.label}
            title={t.projectProgress.title}
            subtitle={t.projectProgress.subtitle}
          />
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Project image */}
          <ScrollReveal animation="fade-in">
            <div className="relative h-75 lg:h-full lg:min-h-112.5 overflow-hidden">
              <Image
                src="/images/project-building.png"
                alt="Milon Grand Residence construction progress"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute top-4 left-4 bg-primary/90 text-white text-xs font-body font-medium px-3 py-1.5 tracking-wide">
                {t.projectProgress.badge}
              </div>
            </div>
          </ScrollReveal>

          {/* Progress info */}
          <ScrollReveal delay={200}>
            <div className="flex flex-col justify-center">
              <span className="text-xs font-body font-semibold tracking-[0.2em] text-secondary uppercase">
                {t.projectProgress.projectLabel}
              </span>
              <h3 className="font-heading text-3xl lg:text-4xl font-semibold text-foreground mt-3 mb-6">
                {t.projectProgress.projectName}
              </h3>

              {/* Progress bar */}
              <div className="mb-6">
                <div className="flex justify-between items-end mb-3">
                  <span className="text-sm text-foreground-muted font-body">
                    {t.projectProgress.progressLabel}
                  </span>
                  <span className="text-2xl font-heading font-bold text-primary">
                    {barWidth}%
                  </span>
                </div>
                <div className="h-2 bg-border overflow-hidden">
                  <div
                    className="h-full bg-secondary transition-all duration-2000 ease-out"
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
              </div>

              {/* Phase indicators */}
              <div className="flex gap-1 mb-8">
                {[
                  { label: t.projectProgress.phases.planning, completed: true },
                  { label: t.projectProgress.phases.development, completed: true },
                  { label: t.projectProgress.phases.construction, completed: false },
                  { label: t.projectProgress.phases.completion, completed: false },
                  { label: t.projectProgress.phases.handover, completed: false },
                ].map((phase) => (
                  <div key={phase.label} className="flex-1 text-center">
                    <div
                      className={`h-1 mb-2 ${phase.completed ? "bg-primary" : "bg-border"
                        }`}
                    />
                    <span
                      className={`text-[.60rem] min-[400px]:text-xs font-body ${phase.completed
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
                    {t.projectProgress.details.locationLabel}
                  </span>
                  <span className="text-sm text-foreground font-medium">
                    {t.projectProgress.details.locationValue}
                  </span>
                </div>
                <div className="p-4 bg-surface-muted border border-border/50">
                  <span className="text-xs text-foreground-muted uppercase tracking-wider block mb-1">
                    {t.projectProgress.details.updatedLabel}
                  </span>
                  <span className="text-sm text-foreground font-medium">
                    {t.projectProgress.details.updatedValue}
                  </span>
                </div>
              </div>

              <Link
                href={localePath("/projects")}
                className="inline-flex items-center gap-2 text-sm text-secondary font-body font-medium transition-all duration-300 hover:gap-3"
              >
                {t.projectProgress.cta}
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
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
