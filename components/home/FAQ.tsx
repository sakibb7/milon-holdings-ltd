"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";

const faqs = [
  {
    q: "What investment opportunities does Milon Holdings offer?",
    a: "Milon Holdings offers three main investment categories: property investments (residential and commercial), land-share investments, and hotel-share investments. Each is designed for different investor profiles and goals.",
  },
  {
    q: "What is a land share?",
    a: "A land share allows you to invest in a portion of a strategically located land project. Instead of purchasing an entire plot, you own a share, making real estate investment more accessible while maintaining ownership rights.",
  },
  {
    q: "How does hotel-share investment work?",
    a: "Hotel-share investment lets you own a fraction of a premium hospitality project. You benefit from professional management while your investment is connected to the hotel's operation and the growing tourism sector.",
  },
  {
    q: "What is the minimum investment?",
    a: "Minimum investment amounts vary by project type and specific opportunity. Please contact our investment advisory team for current pricing on available projects.",
  },
  {
    q: "What documents will I receive?",
    a: "You will receive complete ownership and project documentation, including legal registration papers, project specifications, investment agreements, and regular progress reports.",
  },
  {
    q: "How can I verify project documentation?",
    a: "All project documentation is legally registered and verifiable. Our team can guide you through the verification process, and we encourage independent legal review before any investment.",
  },
  {
    q: "What payment plans are available?",
    a: "We offer flexible payment plans across our projects, including installment options. Specific payment structures vary by project. Contact our team for details on current available plans.",
  },
  {
    q: "Can I transfer my investment?",
    a: "Yes, investments can be transferred subject to the terms of your specific investment agreement and applicable legal procedures. Our team can assist with the transfer process.",
  },
  {
    q: "Where are your projects located?",
    a: "Our projects are strategically located across Bangladesh, including Dhaka, Purbachal, Gazipur, Cox's Bazar, and Kuakata. Each location is selected for its development potential and accessibility.",
  },
  {
    q: "How can I speak with an investment advisor?",
    a: "You can reach our investment advisory team by phone, WhatsApp, email, or by visiting our office in Dhaka. Use the 'Talk to an Advisor' button on our website to get started.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section-padding bg-surface-muted" id="faq">
      <Container>
        <ScrollReveal>
          <SectionHeading
            label="FAQ"
            title="Frequently Asked Questions"
            align="center"
          />
        </ScrollReveal>

        <div className="mt-16 max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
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
