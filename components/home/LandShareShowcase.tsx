import Image from "next/image";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import ScrollReveal from "@/components/ui/ScrollReveal";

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
    <section className="section-padding bg-surface" id="land-shares">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image — right on desktop (order swap) */}
          <ScrollReveal
            animation="scale-in"
            className="order-1 lg:order-2"
          >
            <div className="relative h-[400px] lg:h-[520px] overflow-hidden">
              <Image
                src="/images/hero-2.png"
                alt="Aerial view of land development"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </ScrollReveal>

          {/* Content — left on desktop */}
          <div className="order-2 lg:order-1">
            <ScrollReveal>
              <span className="text-xs font-body font-semibold tracking-[0.25em] uppercase text-secondary">
                LAND SHARE INVESTMENT
              </span>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mt-4 mb-6 leading-tight">
                Land Today.
                <br />
                Opportunity Tomorrow.
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="text-foreground-muted leading-relaxed mb-8 max-w-lg">
                Invest in strategically selected land opportunities structured
                for long-term value. Each project is chosen for its location
                potential, accessibility, and development trajectory.
              </p>
            </ScrollReveal>

            {/* Feature grid */}
            <ScrollReveal delay={300}>
              <div className="grid grid-cols-2 gap-4 mb-10">
                {features.map((feature) => (
                  <div
                    key={feature.label}
                    className="p-4 bg-background border border-border/50"
                  >
                    <span className="text-xs text-foreground-muted uppercase tracking-wider font-body block mb-1">
                      {feature.label}
                    </span>
                    <span className="text-sm text-foreground font-medium">
                      {feature.value}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <Button href="#contact" variant="primary" size="large" showArrow>
                Explore Land Opportunities
              </Button>
            </ScrollReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
