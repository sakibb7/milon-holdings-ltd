"use client";

import Image from "next/image";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";

export default function FinalCTA() {
  const { t } = useLanguage();
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/final-cta.png"
          alt="Premium development aerial view"
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
      <div className="absolute inset-0 grain-overlay" />

      <Container className="relative z-10">
        <ScrollReveal>
          <div className="max-w-2xl mx-auto text-center">
            <span className="text-xs font-body font-semibold tracking-[0.25em] uppercase text-secondary mb-6 block">
              {t.finalCta.label}
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-white leading-tight mb-6">
              {t.finalCta.titleLine1}
              <br />
              {t.finalCta.titleLine2}
            </h2>
            <p className="text-base sm:text-lg text-white/60 leading-relaxed mb-10 max-w-lg mx-auto">
              {t.finalCta.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                href="#projects"
                variant="secondary"
                size="large"
                showArrow
              >
                {t.finalCta.cta}
              </Button>
              <Button
                href="#contact"
                variant="outline"
                size="large"
                className="!border-white/40 !text-white hover:!bg-white/10"
              >
                {t.finalCta.ctaSecondary}
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
