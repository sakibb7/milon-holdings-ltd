import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    image: "/images/category-property.png",
    category: "PROPERTY",
    title: "Own Exceptional Spaces",
    description:
      "Residential and commercial property opportunities in carefully selected locations.",
    href: "#projects",
  },
  {
    image: "/images/hero-2.png",
    category: "LAND SHARES",
    title: "Invest in Tomorrow's Locations",
    description:
      "Strategically selected land opportunities structured for investors.",
    href: "#land-shares",
  },
  {
    image: "/images/hero-3.png",
    category: "HOTEL SHARES",
    title: "Own a Piece of Hospitality",
    description:
      "Investment opportunities connected to premium hospitality projects.",
    href: "#hotel-shares",
  },
];

export default function InvestmentCategories() {
  return (
    <section className="py-24 bg-[#F8F9FA]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-12 lg:px-20">
        
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase mb-3 block">
            Investment Opportunities
          </span>
          <h2 className="text-3xl md:text-5xl font-heading text-[#1E293B] mb-6">
            Opportunities Designed Around You
          </h2>
          <p className="text-[#64748B] text-base md:text-lg">
            Discover a diverse portfolio of strategic investments tailored to secure and grow your wealth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, index) => (
            <Link
              key={index}
              href={cat.href}
              className="group flex flex-col bg-white border border-[#E2E8F0] hover:border-[#D4AF37] hover:shadow-xl transition-all duration-300 rounded-sm overflow-hidden"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <span className="text-xs font-medium tracking-wider text-[#94A3B8] uppercase mb-2">
                  {cat.category}
                </span>
                <h3 className="text-xl md:text-2xl font-heading text-[#1E293B] mb-4">
                  {cat.title}
                </h3>
                <p className="text-[#64748B] text-sm leading-relaxed mb-6 flex-grow">
                  {cat.description}
                </p>
                
                <span className="inline-flex items-center text-sm font-medium text-[#1E293B] group-hover:text-[#D4AF37] transition-colors mt-auto">
                  Learn More
                  <svg className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
