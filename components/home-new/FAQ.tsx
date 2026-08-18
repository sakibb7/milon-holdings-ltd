"use client";

import { useState } from "react";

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
    <section className="py-24 bg-[#F8F9FA]" id="faq">
      <div className="max-w-[800px] mx-auto px-6 sm:px-12">
        
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase mb-4 block">
            FAQ
          </span>
          <h2 className="text-3xl md:text-5xl font-heading text-[#1E293B] mb-6">
            Frequently Asked Questions
          </h2>
          <div className="w-16 h-1 bg-[#D4AF37] mx-auto"></div>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className={`bg-white border transition-colors duration-300 ${isOpen ? "border-[#D4AF37]" : "border-[#E2E8F0]"}`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className={`text-base md:text-lg font-medium pr-4 transition-colors ${isOpen ? "text-[#D4AF37]" : "text-[#1E293B]"}`}>
                    {faq.q}
                  </span>
                  <span className={`flex-shrink-0 transition-transform duration-300 ${isOpen ? "rotate-45 text-[#D4AF37]" : "text-[#94A3B8]"}`}>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                  </span>
                </button>
                <div
                  className="overflow-hidden transition-all duration-300 ease-in-out"
                  style={{
                    maxHeight: isOpen ? "500px" : "0",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <p className="px-6 pb-6 text-[#64748B] leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
