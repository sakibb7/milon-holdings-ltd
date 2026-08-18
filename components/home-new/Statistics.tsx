import AnimatedCounter from "@/components/ui/AnimatedCounter";

const stats = [
  { value: 10, suffix: "+", label: "Years" },
  { value: 15, suffix: "+", label: "Projects" },
  { value: 1000, suffix: "+", label: "Investors" },
  { value: 5, suffix: "+", label: "Locations" },
];

export default function Statistics() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-12 lg:px-20">
        <div className="bg-[#1E293B] px-8 py-16 md:py-20 md:px-16 shadow-2xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 divide-x-0 lg:divide-x lg:divide-[#334155]">
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center flex flex-col items-center justify-center">
                <div className="text-4xl sm:text-5xl lg:text-6xl font-body font-bold tracking-tight text-[#D4AF37] mb-4">
                  <AnimatedCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    duration={2000 + index * 200}
                  />
                </div>
                <span className="text-sm font-semibold uppercase tracking-widest text-[#F8F9FA]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
