import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";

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
    <section className="section-padding bg-background">
      <Container>
        <ScrollReveal>
          <SectionHeading
            label="INVESTMENT OPPORTUNITIES"
            title="Opportunities Designed Around You"
            align="center"
          />
        </ScrollReveal>

        {/* Asymmetric grid: first card large, next two stacked */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Featured card — large */}
          <ScrollReveal delay={100} className="lg:row-span-2">
            <a
              href={categories[0].href}
              className="group block relative h-full min-h-[400px] lg:min-h-full overflow-hidden"
            >
              <div className="absolute inset-0">
                <Image
                  src={categories[0].image}
                  alt={categories[0].title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-10 z-10">
                <span className="text-xs font-body font-semibold tracking-[0.2em] text-secondary uppercase">
                  {categories[0].category}
                </span>
                <h3 className="font-heading text-3xl lg:text-4xl font-semibold text-white mt-3 mb-3">
                  {categories[0].title}
                </h3>
                <p className="text-white/60 text-sm max-w-md leading-relaxed mb-4">
                  {categories[0].description}
                </p>
                <span className="inline-flex items-center gap-2 text-sm text-secondary font-medium transition-all duration-300 group-hover:gap-3">
                  Learn More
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
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </span>
              </div>
            </a>
          </ScrollReveal>

          {/* Two stacked cards */}
          {categories.slice(1).map((cat, i) => (
            <ScrollReveal key={cat.category} delay={200 + i * 100}>
              <a
                href={cat.href}
                className="group block relative h-[280px] lg:h-full min-h-[260px] overflow-hidden"
              >
                <div className="absolute inset-0">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 z-10">
                  <span className="text-xs font-body font-semibold tracking-[0.2em] text-secondary uppercase">
                    {cat.category}
                  </span>
                  <h3 className="font-heading text-2xl lg:text-3xl font-semibold text-white mt-2 mb-2">
                    {cat.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-3">
                    {cat.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm text-secondary font-medium transition-all duration-300 group-hover:gap-3">
                    Learn More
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
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </span>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
