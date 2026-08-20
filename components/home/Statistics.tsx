"use client";

import Container from "@/components/ui/Container";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";

export default function Statistics() {
  const { t } = useLanguage();

  const statsData = [
    { value: 10, suffix: "+", label: t.statistics.years },
    { value: 15, suffix: "+", label: t.statistics.projects },
    { value: 1000, suffix: "+", label: t.statistics.investors },
    { value: 5, suffix: "+", label: t.statistics.locations },
  ];

  return (
    <section
      className="py-16 lg:py-24"
      style={{ backgroundColor: "var(--primary)" }}
    >
      <Container>
        <ScrollReveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {statsData.map((stat, index) => (
              <div key={stat.label} className="text-center">
                <div className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-2">
                  <AnimatedCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    duration={2000 + index * 200}
                  />
                </div>
                <span className="text-xs font-body font-semibold uppercase tracking-[0.2em] text-secondary">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
