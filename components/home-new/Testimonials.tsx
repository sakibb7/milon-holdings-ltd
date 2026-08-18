"use client";

import { useState } from "react";

const testimonials = [
  {
    quote:
      "A professional experience from consultation to investment. The team at Milon Holdings guided us through every step with transparency and expertise.",
    name: "Investor",
    project: "Milon Grand Residence",
  },
  {
    quote:
      "The land-share model made it accessible for me to invest in real estate for the first time. Clear documentation and regular updates gave me confidence.",
    name: "Investor",
    project: "Milon Green Valley",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-[#F8F9FA]">
      <div className="max-w-[1000px] mx-auto px-6 sm:px-12 lg:px-20 text-center">
        <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase mb-4 block">
          Testimonials
        </span>
        <h2 className="text-3xl md:text-5xl font-heading text-[#1E293B] mb-16">
          What Our Investors Say
        </h2>

        <div className="relative bg-white p-12 md:p-20 shadow-xl">
          <span className="absolute top-8 left-8 text-8xl font-heading text-[#E2E8F0] leading-none select-none pointer-events-none">
            &ldquo;
          </span>
          
          <div className="relative z-10 min-h-[150px] flex flex-col justify-center">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`transition-opacity duration-700 absolute inset-0 flex flex-col justify-center items-center ${
                  index === current ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                }`}
              >
                <blockquote className="text-xl md:text-3xl font-heading text-[#1E293B] leading-snug italic mb-8 max-w-3xl">
                  "{testimonial.quote}"
                </blockquote>
                
                <div>
                  <p className="text-base font-semibold text-[#1E293B] uppercase tracking-wider">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-[#64748B] mt-1">
                    {testimonial.project}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center items-center gap-6 mt-16 relative z-10">
            <button
              onClick={prev}
              className="w-12 h-12 flex items-center justify-center border border-[#E2E8F0] text-[#1E293B] hover:border-[#1E293B] transition-colors rounded-full"
              aria-label="Previous testimonial"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i === current ? "bg-[#D4AF37]" : "bg-[#E2E8F0]"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-12 h-12 flex items-center justify-center border border-[#E2E8F0] text-[#1E293B] hover:border-[#1E293B] transition-colors rounded-full"
              aria-label="Next testimonial"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
