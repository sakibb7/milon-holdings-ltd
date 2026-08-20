"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";

export default function FAQ() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section-padding bg-surface-muted" id="faq">
      <Container>
        <ScrollReveal>
          <SectionHeading
            label={t.faq.label}
            title={t.faq.title}
            align="center"
          />
        </ScrollReveal>

        <div className="mt-16 max-w-3xl mx-auto">
          {t.faq.items.map((faq, index) => (
            <ScrollReveal key={index} delay={index * 40}>
              <div className="border-b border-border/70">
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full flex items-center justify-between py-5 text-left group cursor-pointer"
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span className="font-body text-base font-medium text-foreground pr-4 group-hover:text-primary transition-colors duration-300">
                    {faq.q}
                  </span>
                  <span
                    className={`flex-shrink-0 w-8 h-8 flex items-center justify-center border transition-all duration-300 ${
                      openIndex === index
                        ? "border-secondary bg-secondary text-black rotate-45"
                        : "border-border text-foreground-muted"
                    }`}
                  >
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
                        d="M12 4.5v15m7.5-7.5h-15"
                      />
                    </svg>
                  </span>
                </button>
                <div
                  id={`faq-answer-${index}`}
                  className="overflow-hidden transition-all duration-500 ease-out"
                  style={{
                    maxHeight: openIndex === index ? "200px" : "0",
                    opacity: openIndex === index ? 1 : 0,
                  }}
                  role="region"
                >
                  <p className="text-sm text-foreground-muted leading-relaxed pb-5 pr-12">
                    {faq.a}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
