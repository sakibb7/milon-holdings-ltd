import Image from "next/image";
import Link from "next/link";

export default function HotelShareShowcase() {
  return (
    <section className="py-24 bg-white" id="hotel-shares">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-12 lg:px-20">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Image - Left */}
          <div className="w-full lg:w-1/2">
            <div className="relative h-[500px] lg:h-[650px] w-full">
              <Image
                src="/images/hero-3.png"
                alt="Premium hotel resort investment"
                fill
                className="object-cover rounded-sm shadow-2xl"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 border border-black/10 rounded-sm" />
            </div>
          </div>

          {/* Content - Right */}
          <div className="w-full lg:w-1/2">
            <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase mb-4 block">
              Hotel Share Investment
            </span>
            
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading text-[#1E293B] mb-8 leading-[1.1]">
              A New Way to<br />
              <span className="italic text-[#64748B]">Own Hospitality.</span>
            </h2>
            
            <div className="w-16 h-1 bg-[#D4AF37] mb-8"></div>
            
            <p className="text-[#64748B] text-lg leading-relaxed mb-12">
              Experience an investment model that connects ownership with the
              growing hospitality sector. Own a share in premium hotel and
              resort projects across Bangladesh&apos;s most sought-after
              destinations.
            </p>

            <div className="grid grid-cols-2 gap-x-8 gap-y-10 mb-12">
              {[
                { label: "Destinations", value: "Premium Locations" },
                { label: "Returns", value: "Revenue Share" },
                { label: "Management", value: "Professional" },
                { label: "Documentation", value: "Full Ownership" },
              ].map((item) => (
                <div key={item.label} className="flex flex-col border-t border-[#E2E8F0] pt-4">
                  <span className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wider mb-2">
                    {item.label}
                  </span>
                  <span className="text-lg font-heading text-[#1E293B]">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#1E293B] text-[#FFFFFF] font-medium hover:bg-[#334155] transition-colors duration-300 uppercase tracking-wider text-sm"
            >
              Explore Hotel Shares
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
