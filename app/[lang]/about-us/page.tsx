import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageBanner from "@/components/ui/PageBanner";
import Container from "@/components/ui/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import Button from "@/components/ui/Button";
import TeamSection from "@/components/about/TeamSection";
import type { Metadata } from "next";
import { i18n } from "@/i18n";

export const metadata: Metadata = {
  title: "About Us | Milon Holdings Ltd.",
  description:
    "Learn about Milon Holdings Ltd. — our mission, values, and commitment to creating meaningful property, land-share, and hotel-share investment opportunities across Bangladesh.",
  openGraph: {
    title: "About Us | Milon Holdings Ltd.",
    description:
      "Learn about Milon Holdings Ltd. — our mission, values, and commitment to premium real estate investments.",
  },
};

const stats = [
  { value: 10, suffix: "+", label: "Years Experience" },
  { value: 15, suffix: "+", label: "Projects" },
  { value: 1000, suffix: "+", label: "Investors" },
  { value: 4, suffix: "", label: "Active Developments" },
];

const values = [
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21"
        />
      </svg>
    ),
    title: "Integrity",
    description:
      "Every transaction is backed by clear documentation, transparent processes, and honest communication with our investors.",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
    title: "Vision",
    description:
      "We identify projects with long-term growth potential, focusing on strategic locations and sustainable development.",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z"
        />
      </svg>
    ),
    title: "Quality",
    description:
      "From planning to execution, we maintain the highest standards in every aspect of our developments.",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
        />
      </svg>
    ),
    title: "Community",
    description:
      "We build more than properties — we create communities where families thrive and investments grow.",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12.75 3.03v.568c0 .334.148.65.405.864a4.5 4.5 0 010 6.836.886.886 0 00-.405.864v.568a8.961 8.961 0 006.854-8.85 8.961 8.961 0 00-6.854-8.85zM12.75 3.03A8.981 8.981 0 0012 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.25 0 .498-.01.744-.03"
        />
      </svg>
    ),
    title: "Sustainability",
    description:
      "Our eco-conscious approach ensures projects that respect the environment while delivering returns.",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"
        />
      </svg>
    ),
    title: "Growth",
    description:
      "We continuously expand our portfolio, seeking new opportunities that deliver sustainable long-term value.",
  },
];

const milestones = [
  {
    year: "2016",
    title: "Company Founded",
    description:
      "Milon Holdings Ltd. was established with a vision to create meaningful investment opportunities.",
  },
  {
    year: "2018",
    title: "First Major Project",
    description:
      "Launched Padma Eco City — a visionary eco-friendly township on the Dhaka-Mawa Highway.",
  },
  {
    year: "2020",
    title: "Hotel Share Launch",
    description:
      "Introduced the hotel-share investment model with The Bay Icon at Cox's Bazar.",
  },
  {
    year: "2022",
    title: "Portfolio Expansion",
    description:
      "Expanded into land-share investments with Dhaka Western Valley and The Bay Icon Phase 2.",
  },
  {
    year: "2024",
    title: "1000+ Investors",
    description:
      "Crossed 1000 active investors, establishing Milon Holdings as a trusted name in real estate.",
  },
];

export default async function AboutPage({ params }: PageProps<"/[lang]/about-us">) {
  const { lang } = await params;
  const lp = (path: string) => lang === i18n.defaultLocale ? path : `/${lang}${path}`;
  return (
    <>
      <Header />
      <main>
        <PageBanner
          title="About Milon Holdings"
          subtitle="Building assets. Creating opportunities. A trusted name in Bangladesh's real estate landscape."
          backgroundImage="/images/about.png"
          breadcrumbs={[
            { label: "Home", href: lp("/") },
            { label: "About Us" },
          ]}
        />

        {/* Story Section */}
        <section className="section-padding bg-background">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Image */}
              <ScrollReveal animation="fade-in">
                <div className="relative h-[400px] sm:h-[500px] lg:h-[580px] overflow-hidden">
                  <Image
                    src="/images/about.png"
                    alt="Milon Holdings office"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute -bottom-3 -right-3 w-full h-full border-2 border-secondary/30 -z-10" />
                </div>
              </ScrollReveal>

              {/* Text */}
              <div>
                <ScrollReveal>
                  <span className="text-xs font-body font-semibold tracking-[0.2em] uppercase text-secondary">
                    OUR STORY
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
                    Milon Holdings Ltd. is focused on creating meaningful
                    investment opportunities across property, land, and
                    hospitality. With a commitment to strategic locations,
                    quality development, and transparent processes, we help
                    investors build long-term value.
                  </p>
                  <p className="text-foreground-muted leading-relaxed mb-4">
                    Our portfolio spans residential and commercial properties,
                    land-share investments, and hotel-share opportunities — each
                    carefully selected for sustainable growth potential.
                  </p>
                  <p className="text-foreground-muted leading-relaxed">
                    Founded with a clear vision to democratize real estate
                    investment in Bangladesh, we have grown from a single project
                    to a diversified portfolio that serves over 1,000 investors
                    nationwide.
                  </p>
                </ScrollReveal>
              </div>
            </div>
          </Container>
        </section>

        {/* Stats */}
        <section className="py-16 sm:py-20 bg-primary-dark">
          <Container>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
              {stats.map((stat, index) => (
                <ScrollReveal key={stat.label} delay={index * 100}>
                  <div className="text-center">
                    <div className="font-heading text-4xl lg:text-5xl font-bold text-white">
                      <AnimatedCounter
                        target={stat.value}
                        suffix={stat.suffix}
                      />
                    </div>
                    <span className="text-xs font-body text-white/50 uppercase tracking-wider mt-2 block">
                      {stat.label}
                    </span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </Container>
        </section>

        {/* Mission & Vision */}
        <section className="section-padding bg-surface">
          <Container>
            <ScrollReveal>
              <div className="max-w-3xl mx-auto text-center mb-16">
                <span className="text-xs font-body font-semibold tracking-[0.2em] uppercase text-secondary">
                  MISSION & VISION
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mt-4 mb-6">
                  What Drives Us
                </h2>
                <div className="gold-accent-line mx-auto mt-2" />
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <ScrollReveal delay={100}>
                <div className="bg-background border border-border/50 p-8 sm:p-10 h-full">
                  <div className="w-12 h-12 flex items-center justify-center bg-primary/10 text-primary mb-6">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                      />
                    </svg>
                  </div>
                  <h3 className="font-heading text-2xl font-semibold text-foreground mb-4">
                    Our Mission
                  </h3>
                  <p className="text-foreground-muted leading-relaxed">
                    To provide accessible, transparent, and high-quality
                    investment opportunities in real estate — empowering
                    individuals to build wealth through property, land-share, and
                    hotel-share investments across Bangladesh.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={200}>
                <div className="bg-background border border-border/50 p-8 sm:p-10 h-full">
                  <div className="w-12 h-12 flex items-center justify-center bg-secondary/10 text-secondary mb-6">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="font-heading text-2xl font-semibold text-foreground mb-4">
                    Our Vision
                  </h3>
                  <p className="text-foreground-muted leading-relaxed">
                    To become Bangladesh's most trusted real estate investment
                    company — known for integrity, innovation, and delivering
                    exceptional value to investors and communities alike.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </Container>
        </section>

        {/* Values */}
        <section className="section-padding bg-surface-muted">
          <Container>
            <ScrollReveal>
              <div className="max-w-3xl mx-auto text-center mb-16">
                <span className="text-xs font-body font-semibold tracking-[0.2em] uppercase text-secondary">
                  OUR VALUES
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mt-4 mb-6">
                  What We Stand For
                </h2>
                <div className="gold-accent-line mx-auto mt-2" />
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
              {values.map((value, index) => (
                <ScrollReveal key={value.title} delay={index * 80}>
                  <div className="group flex gap-5">
                    <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border border-border text-primary group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300">
                      {value.icon}
                    </div>
                    <div>
                      <h3 className="font-heading text-xl font-semibold text-foreground mb-2">
                        {value.title}
                      </h3>
                      <p className="text-sm text-foreground-muted leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </Container>
        </section>

        {/* Timeline */}
        <section className="section-padding bg-background">
          <Container>
            <ScrollReveal>
              <div className="max-w-3xl mx-auto text-center mb-16">
                <span className="text-xs font-body font-semibold tracking-[0.2em] uppercase text-secondary">
                  OUR JOURNEY
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mt-4 mb-6">
                  Key Milestones
                </h2>
                <div className="gold-accent-line mx-auto mt-2" />
              </div>
            </ScrollReveal>

            <div className="max-w-3xl mx-auto">
              {milestones.map((milestone, index) => (
                <ScrollReveal key={milestone.year} delay={index * 100}>
                  <div className="flex gap-6 sm:gap-8 relative">
                    {/* Timeline line */}
                    {index < milestones.length - 1 && (
                      <div className="absolute left-[23px] sm:left-[27px] top-12 bottom-0 w-px bg-border" />
                    )}
                    {/* Dot */}
                    <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center bg-primary text-white font-heading text-sm sm:text-base font-bold relative z-10">
                      {milestone.year}
                    </div>
                    {/* Content */}
                    <div className="pb-10">
                      <h3 className="font-heading text-xl sm:text-2xl font-semibold text-foreground mb-2">
                        {milestone.title}
                      </h3>
                      <p className="text-sm text-foreground-muted leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </Container>
        </section>

        {/* Team Section */}
        <TeamSection />

        {/* CTA */}
        <section className="relative py-20 sm:py-28 overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/final-cta.png"
              alt="Milon Holdings"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/95 to-primary/90" />
            <div className="grain-overlay" />
          </div>
          <Container>
            <div className="relative z-10 text-center max-w-2xl mx-auto">
              <ScrollReveal>
                <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
                  Ready to Explore Opportunities?
                </h2>
                <p className="text-white/70 mb-8 text-base sm:text-lg leading-relaxed">
                  Discover our portfolio of premium investment opportunities or
                  speak with an advisor today.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Button
                    href={lp("/projects")}
                    variant="secondary"
                    size="large"
                    showArrow
                  >
                    Explore Projects
                  </Button>
                  <Button
                    href={lp("/contact")}
                    variant="outline"
                    size="large"
                    className="!border-white/40 !text-white hover:!bg-white/10"
                  >
                    Contact Us
                  </Button>
                </div>
              </ScrollReveal>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
