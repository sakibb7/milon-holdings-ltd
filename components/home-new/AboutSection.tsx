import Image from "next/image";
import Link from "next/link";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const stats = [
  { value: 10, suffix: "+", label: "Years Experience" },
  { value: 15, suffix: "+", label: "Projects" },
  { value: 1000, suffix: "+", label: "Investors" },
];

export default function AboutSection() {
  return (
    <section className="py-24 bg-[#F8F9FA]" id="about">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-12 lg:px-20">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Content - Left */}
          <div className="w-full lg:w-1/2 order-2 lg:order-1">
            <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase mb-4 block">
              About Milon Holdings
            </span>
            
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading text-[#1E293B] mb-8 leading-[1.1]">
              Building Assets.<br />
              Creating Opportunities.
            </h2>
            
            <div className="w-16 h-1 bg-[#D4AF37] mb-8"></div>
            
            <p className="text-[var(--foreground-muted)] text-lg leading-relaxed mb-6">
              Milon Holdings Ltd. is focused on creating meaningful investment
              opportunities across property, land, and hospitality. With a
              commitment to strategic locations, quality development, and
              transparent processes, we help investors build long-term value.
            </p>
            <p className="text-[var(--foreground-muted)] text-lg leading-relaxed mb-12">
              Our portfolio spans residential and commercial properties,
              land-share investments, and hotel-share opportunities — each
              carefully selected for sustainable growth potential.
            </p>

            <div className="grid grid-cols-3 gap-4 lg:gap-8 mb-12">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <div className="text-3xl md:text-4xl font-body font-bold tracking-tight text-[#1E293B] mb-2">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <span className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wider">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="#about"
              className="inline-flex items-center justify-center px-8 py-4 border border-[#1E293B] text-[#1E293B] font-medium hover:bg-[#1E293B] hover:text-[#FFFFFF] transition-all duration-300 uppercase tracking-wider text-sm"
            >
              Discover Our Story
            </Link>
          </div>

          {/* Image - Right */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2">
            <div className="relative h-[500px] lg:h-[700px] w-full">
              <div className="absolute inset-0 bg-[#E2E8F0] translate-x-4 translate-y-4"></div>
              <div className="absolute inset-0 relative h-full w-full">
                <Image
                  src="/images/about.png"
                  alt="Milon Holdings office building"
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
