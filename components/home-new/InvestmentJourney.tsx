"use client";

import { useState } from "react";

const steps = [
  {
    number: "01",
    title: "Discover",
    description: "Explore available projects and find the perfect match for your investment goals and portfolio.",
  },
  {
    number: "02",
    title: "Consult",
    description: "Speak with our expert investment advisors to understand the potential, risks, and timeline.",
  },
  {
    number: "03",
    title: "Verify",
    description: "Review all project details, legal documentation, and compliance certificates for complete peace of mind.",
  },
  {
    number: "04",
    title: "Invest",
    description: "Complete the seamless booking and investment process through our secure platform.",
  },
  {
    number: "05",
    title: "Own",
    description: "Receive your ownership documentation, regular construction updates, and eventual returns.",
  },
];

export default function InvestmentJourney() {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section className="py-24 bg-[#F8F9FA]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-12 lg:px-20">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Header - Left */}
          <div className="w-full lg:w-5/12 lg:sticky lg:top-32 self-start">
            <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase mb-4 block">
              How It Works
            </span>
            <h2 className="text-4xl md:text-5xl font-heading text-[#1E293B] mb-6">
              From Opportunity to Ownership
            </h2>
            <div className="w-16 h-1 bg-[#D4AF37]"></div>
            <p className="mt-8 text-[#64748B] text-lg leading-relaxed">
              Our streamlined process ensures transparency and confidence at every step of your investment journey. We guide you from initial discovery to final ownership.
            </p>
          </div>

          {/* Timeline - Right */}
          <div className="w-full lg:w-7/12">
            <div className="relative pl-8 md:pl-12 border-l border-[#E2E8F0] space-y-12">
              {steps.map((step, index) => {
                const isActive = activeStep === index;
                return (
                  <div 
                    key={step.number}
                    className="relative cursor-pointer group"
                    onClick={() => setActiveStep(index)}
                  >
                    {/* Timeline Dot */}
                    <div className="absolute -left-[41px] md:-left-[57px] top-1">
                      <div className={`w-[18px] h-[18px] rounded-full border-2 transition-all duration-300 ${
                        isActive 
                          ? "bg-[#D4AF37] border-[#D4AF37] shadow-[0_0_0_4px_rgba(212,175,55,0.2)]" 
                          : "bg-[#F8F9FA] border-[#CBD5E1] group-hover:border-[#D4AF37]"
                      }`} />
                    </div>

                    {/* Content Area */}
                    <div className={`transition-all duration-300 ${isActive ? "opacity-100" : "opacity-60 group-hover:opacity-100"}`}>
                      <div className="flex items-baseline gap-4 mb-3">
                        <span className="text-2xl font-heading font-bold text-[#D4AF37]">
                          {step.number}
                        </span>
                        <h3 className={`text-2xl font-heading transition-colors ${isActive ? "text-[#1E293B]" : "text-[#64748B]"}`}>
                          {step.title}
                        </h3>
                      </div>
                      
                      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isActive ? "max-h-40 opacity-100 mt-2" : "max-h-0 opacity-0"}`}>
                        <p className="text-[#64748B] leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
