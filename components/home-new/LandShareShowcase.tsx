import Image from "next/image";
import Link from "next/link";

const features = [
  { label: "Location", value: "Gazipur, Purbachal & More" },
  { label: "Land Size", value: "3–10 Katha Shares" },
  { label: "Road Access", value: "30ft–60ft Roads" },
  { label: "Nearby", value: "Schools, Markets, Highways" },
  { label: "Model", value: "Shared Ownership" },
  { label: "Availability", value: "Limited Shares Open" },
];

export default function LandShareShowcase() {
  return (
    <section className="py-24 bg-[#F8F9FA]" id="land-shares">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-12 lg:px-20">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

          {/* Content - Left */}
          <div className="w-full lg:w-1/2 order-2 lg:order-1">
            <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase mb-4 block">
              Land Share Investment
            </span>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading text-[#1E293B] mb-8 leading-[1.1]">
              Land Today.<br />
              <span className="italic text-[#64748B]">Opportunity Tomorrow.</span>
            </h2>

            <div className="w-16 h-1 bg-[#D4AF37] mb-8"></div>

            <p className="text-[#64748B] text-lg leading-relaxed mb-12">
              Invest in strategically selected land opportunities structured
              for long-term value. Each project is chosen for its location
              potential, accessibility, and development trajectory.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-12">
              {features.map((feature) => (
                <div key={feature.label} className="p-5 bg-white border border-[#E2E8F0] hover:border-[#D4AF37] transition-colors">
                  <span className="text-xs font-heading font-semibold text-[#94A3B8] uppercase tracking-wider mb-2 block">
                    {feature.label}
                  </span>
                  <span className="text-base text-[#1E293B]">
                    {feature.value}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-white border border-[#1E293B] text-[#1E293B] font-medium hover:bg-[#1E293B] hover:text-[#FFFFFF] transition-colors duration-300 uppercase tracking-wider text-sm"
            >
              Explore Land Opportunities
            </Link>
          </div>

          {/* Image - Right */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2">
            <div className="relative h-[500px] lg:h-[650px] w-full">
              <Image
                src="/images/hero-2.png"
                alt="Aerial view of land development"
                fill
                className="object-cover rounded-sm shadow-xl"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 border border-black/10 rounded-sm" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
