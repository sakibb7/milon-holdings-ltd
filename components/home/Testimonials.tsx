import Container from "@/components/ui/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";

const testimonials = [
  {
    quote:
      "A professional experience from consultation to investment. The team at Milon Holdings guided us through every step with transparency and expertise.",
    name: "Investor",
    project: "Milon Grand Residence",
    placeholder: true,
  },
  {
    quote:
      "The land-share model made it accessible for me to invest in real estate for the first time. Clear documentation and regular updates gave me confidence.",
    name: "Investor",
    project: "Milon Green Valley",
    placeholder: true,
  },
];

export default function Testimonials() {
  return (
    <section className="section-padding bg-background">
      <Container>
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-xs font-body font-semibold tracking-[0.2em] uppercase text-secondary">
              TESTIMONIALS
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground mt-4">
              What Our Investors Say
            </h2>
            <div className="gold-accent-line mx-auto mt-4" />
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={index} delay={index * 150}>
              <div className="relative p-8 lg:p-10 bg-surface border border-border/50">
                {/* Large quotation mark */}
                <span className="absolute top-4 left-6 text-7xl font-heading text-secondary/15 leading-none select-none">
                  &ldquo;
                </span>

                <blockquote className="relative z-10 mt-8">
                  <p className="text-base lg:text-lg text-foreground leading-relaxed italic font-body">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                </blockquote>

                <div className="mt-6 pt-4 border-t border-border/50">
                  <p className="text-sm font-body font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-foreground-muted mt-0.5">
                    {testimonial.project}
                  </p>
                  {testimonial.placeholder && (
                    <p className="text-[10px] text-secondary/60 uppercase tracking-wider mt-2 font-body">
                      Placeholder — Replace with verified testimonial
                    </p>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
