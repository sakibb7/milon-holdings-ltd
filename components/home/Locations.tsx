import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";

const locations = [
  {
    name: "Dhaka",
    categories: ["Property", "Commercial"],
    projects: 5,
  },
  {
    name: "Purbachal",
    categories: ["Property", "Land Share"],
    projects: 3,
  },
  {
    name: "Gazipur",
    categories: ["Land Share"],
    projects: 4,
  },
  {
    name: "Cox's Bazar",
    categories: ["Hotel Share"],
    projects: 2,
  },
  {
    name: "Kuakata",
    categories: ["Hotel Share", "Land Share"],
    projects: 1,
  },
];

export default function Locations() {
  return (
    <section className="section-padding bg-surface-muted">
      <Container>
        <ScrollReveal>
          <SectionHeading
            label="LOCATIONS"
            title="Strategically Positioned for Tomorrow"
            align="center"
          />
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {locations.map((location, index) => (
            <ScrollReveal key={location.name} delay={index * 80}>
              <div className="group p-6 lg:p-8 bg-surface border border-border/50 hover:border-secondary/40 transition-all duration-500 text-center lg:text-left">
                {/* Location pin icon */}
                <div className="w-10 h-10 mx-auto lg:mx-0 flex items-center justify-center border border-border text-primary mb-4 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                    />
                  </svg>
                </div>

                <h3 className="font-heading text-xl font-semibold text-foreground mb-2">
                  {location.name}
                </h3>
                <p className="text-xs text-foreground-muted font-body mb-3">
                  {location.projects} Project{location.projects > 1 ? "s" : ""}
                </p>
                <div className="flex flex-wrap gap-1.5 justify-center lg:justify-start">
                  {location.categories.map((cat) => (
                    <span
                      key={cat}
                      className="text-[10px] uppercase tracking-wider text-secondary bg-secondary/10 px-2 py-0.5 font-body font-medium"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
