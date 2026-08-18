import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="py-24 bg-[#1E293B] relative overflow-hidden">
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#D4AF37] opacity-[0.03] rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-[1280px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10 text-center">
        
        <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase mb-6 block">
          Start Your Journey
        </span>
        
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading text-[#FFFFFF] leading-tight mb-8">
          Your Next Opportunity<br />
          <span className="italic text-[#E2E8F0]">Starts Here.</span>
        </h2>
        
        <p className="text-[#E2E8F0] text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto mb-12">
          Explore our latest investment opportunities or speak with our team
          to find the right option for you.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Link
            href="#projects"
            className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-4 bg-[#D4AF37] text-[#1E293B] font-bold hover:bg-white transition-colors duration-300 uppercase tracking-wider text-sm shadow-lg shadow-[#D4AF37]/20"
          >
            Explore Projects
          </Link>
          <Link
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-4 bg-transparent border border-[#F8F9FA] text-[#F8F9FA] font-bold hover:bg-[#F8F9FA] hover:text-[#1E293B] transition-colors duration-300 uppercase tracking-wider text-sm"
          >
            Talk to an Advisor
          </Link>
        </div>

      </div>
    </section>
  );
}
