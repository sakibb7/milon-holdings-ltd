import Image from "next/image";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function HotelShareShowcase() {
  return (
    <section
      className="relative py-20 lg:py-32 overflow-hidden"
      id="hotel-shares"
      style={{ backgroundColor: "var(--primary-dark)" }}
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-3.png"
          alt="Luxury hotel resort"
          fill
          className="object-cover opacity-30"
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary-dark)] via-[var(--primary-dark)]/90 to-[var(--primary-dark)]/70" />
      <div className="absolute inset-0 grain-overlay" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <ScrollReveal>
              <span className="text-xs font-body font-semibold tracking-[0.25em] uppercase text-secondary">
                HOTEL SHARE INVESTMENT
              </span>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-semibold text-white mt-4 mb-6 leading-tight">
                A New Way to
                <br />
                <span className="text-secondary">Own Hospitality.</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="text-white/60 text-base sm:text-lg leading-relaxed max-w-lg mb-8">
                Experience an investment model that connects ownership with the
                growing hospitality sector. Own a share in premium hotel and
                resort projects across Bangladesh&apos;s most sought-after
                destinations.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="grid grid-cols-2 gap-6 mb-10">
                {[
                  { label: "Destinations", value: "Premium Locations" },
                  { label: "Returns", value: "Revenue Share" },
                  { label: "Management", value: "Professional" },
                  { label: "Documentation", value: "Full Ownership" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="border-l-2 border-secondary/40 pl-4"
                  >
                    <span className="text-xs text-white/40 uppercase tracking-wider font-body block mb-1">
                      {item.label}
                    </span>
                    <span className="text-sm text-white/80 font-medium">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <Button href="#contact" variant="secondary" size="large" showArrow>
                Explore Hotel Shares
              </Button>
            </ScrollReveal>
          </div>

          {/* Image */}
          <ScrollReveal delay={200} animation="scale-in">
            <div className="relative h-[400px] lg:h-[520px] overflow-hidden">
              <Image
                src="/images/hero-3.png"
                alt="Premium hotel resort investment"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Gold border accent */}
              <div className="absolute inset-0 border border-secondary/20" />
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
