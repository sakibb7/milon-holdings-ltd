import Image from "next/image";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import ScrollReveal from "@/components/ui/ScrollReveal";

const stats = [
  { value: 10, suffix: "+", label: "Years Experience" },
  { value: 15, suffix: "+", label: "Projects" },
  { value: 1000, suffix: "+", label: "Investors" },
];

export default function AboutSection() {
  return (
    <section className="section-padding bg-background" id="about">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image — left */}
          <ScrollReveal animation="fade-in">
            <div className="relative h-[400px] sm:h-[500px] lg:h-[600px] overflow-hidden">
              <Image
                src="/images/about.png"
                alt="Milon Holdings office building"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Gold accent frame */}
              <div className="absolute -bottom-3 -right-3 w-full h-full border-2 border-secondary/30 -z-10" />
            </div>
          </ScrollReveal>

          {/* Content — right */}
          <div>
            <ScrollReveal>
              <span className="text-xs font-body font-semibold tracking-[0.2em] uppercase text-secondary">
                ABOUT MILON HOLDINGS
              </span>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mt-4 mb-6 leading-tight">
                Building Assets.
                <br />
                Creating Opportunities.
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="text-foreground-muted leading-relaxed mb-4">
                Milon Holdings Ltd. is focused on creating meaningful investment
                opportunities across property, land, and hospitality. With a
                commitment to strategic locations, quality development, and
                transparent processes, we help investors build long-term value.
              </p>
              <p className="text-foreground-muted leading-relaxed mb-8">
                Our portfolio spans residential and commercial properties,
                land-share investments, and hotel-share opportunities — each
                carefully selected for sustainable growth potential.
              </p>
            </ScrollReveal>

            {/* Stats */}
            <ScrollReveal delay={300}>
              <div className="grid grid-cols-3 gap-6 mb-8 pt-8 border-t border-border">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-heading text-3xl lg:text-4xl font-bold text-primary">
                      <AnimatedCounter
                        target={stat.value}
                        suffix={stat.suffix}
                      />
                    </div>
                    <span className="text-xs font-body text-foreground-muted uppercase tracking-wider mt-1 block">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <Button href="#about" variant="primary" showArrow>
                Discover Our Story
              </Button>
            </ScrollReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
