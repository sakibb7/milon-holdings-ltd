"use client";

import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { bayIconMemberships, type MembershipTier } from "@/data/membership";
import { useLanguage } from "@/context/LanguageContext";
import { notFound } from "next/navigation";

/* Tier accent palettes */
const tierThemes: Record<string, { accent: string; accentLight: string; gradient: string; cardBg: string }> = {
  silver:    { accent: "#71747A", accentLight: "#A8A9AD", gradient: "from-[#E8E8E8] via-[#C0C0C0] to-[#A8A9AD]", cardBg: "bg-gradient-to-br from-[#fafafa] to-[#eeeeee]" },
  gold:      { accent: "#9A7B1A", accentLight: "#D4AF37", gradient: "from-[#F5E6A3] via-[#D4AF37] to-[#9A7B1A]", cardBg: "bg-gradient-to-br from-[#FFF9E6] to-[#FFF3CC]" },
  elite:     { accent: "#2C3E50", accentLight: "#4CA1AF", gradient: "from-[#4CA1AF] via-[#2C3E50] to-[#1A252F]", cardBg: "bg-gradient-to-br from-[#EBF5FB] to-[#D6EAF8]" },
  signature: { accent: "#6C3483", accentLight: "#A569BD", gradient: "from-[#D2B4DE] via-[#A569BD] to-[#6C3483]", cardBg: "bg-gradient-to-br from-[#F4ECF7] to-[#E8DAEF]" },
  royal:     { accent: "#1B2A6B", accentLight: "#4169E1", gradient: "from-[#7B9CF5] via-[#4169E1] to-[#1B2A6B]", cardBg: "bg-gradient-to-br from-[#EBF0FF] to-[#D6E4FF]" },
  icon:      { accent: "#1A1A1A", accentLight: "#C8A96B", gradient: "from-[#C8A96B] via-[#1A1A1A] to-[#0D0D0D]", cardBg: "bg-gradient-to-br from-[#F5F0E6] to-[#EDE4D3]" },
};

interface Props {
  tierSlug: string;
}

export default function MembershipDetailClient({ tierSlug }: Props) {
  const { localePath } = useLanguage();

  const tier = bayIconMemberships.find(
    (m) => m.name.toLowerCase() === tierSlug.toLowerCase()
  );

  if (!tier) {
    notFound();
  }

  const theme = tierThemes[tierSlug.toLowerCase()] ?? tierThemes.silver;
  const currentIndex = bayIconMemberships.findIndex((m) => m.name.toLowerCase() === tierSlug.toLowerCase());
  const prevTier = currentIndex > 0 ? bayIconMemberships[currentIndex - 1] : null;
  const nextTier = currentIndex < bayIconMemberships.length - 1 ? bayIconMemberships[currentIndex + 1] : null;

  return (
    <>
      <Header />
      <main>
        {/* ── Hero Section ── */}
        <section className="relative min-h-[520px] sm:min-h-[600px] flex items-center overflow-hidden">
          {/* Background gradient */}
          <div className={`absolute inset-0 bg-gradient-to-br ${theme.gradient}`} />
          <div className="absolute inset-0 bg-black/40" />
          <div className="grain-overlay" />

          {/* Content */}
          <div className="relative z-10 w-full">
            <Container>
              <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 pt-28 sm:pt-32 pb-12">
                {/* Left: Text */}
                <div className="flex-1 text-center lg:text-left">
                  {/* Breadcrumbs */}
                  <nav aria-label="Breadcrumb" className="mb-6">
                    <ol className="flex items-center justify-center lg:justify-start gap-2 text-sm font-body text-white/50">
                      <li className="flex items-center gap-2">
                        <Link href={localePath("/")} className="hover:text-secondary transition-colors duration-300">Home</Link>
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-3.5 h-3.5 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                        </svg>
                        <Link href={localePath("/membership")} className="hover:text-secondary transition-colors duration-300">Memberships</Link>
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-3.5 h-3.5 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                        </svg>
                        <span className="text-white/80">{tier.name}</span>
                      </li>
                    </ol>
                  </nav>

                  {tier.badge && (
                    <span className="inline-block text-xs font-body font-bold tracking-[0.2em] text-white/70 border border-white/20 px-4 py-1.5 rounded-sm mb-4">
                      {tier.badge}
                    </span>
                  )}
                  <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-3">
                    {tier.name} <span className="text-secondary">Membership</span>
                  </h1>
                  {tier.heroLabel && (
                    <p className="text-sm sm:text-base font-body text-white/50 tracking-wide uppercase mb-4">
                      {tier.heroLabel}
                    </p>
                  )}
                  <p className="text-base sm:text-lg text-white/70 max-w-xl leading-relaxed font-body mb-8">
                    {tier.description}
                  </p>

                  {/* Price CTA */}
                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    <div className="flex items-baseline gap-1">
                      <span className="text-5xl font-heading font-bold text-white">${tier.amount}</span>
                      <span className="text-sm text-white/50 font-body">/one-time</span>
                    </div>
                    <a
                      href="tel:+8801339338386"
                      className="px-8 py-3 bg-secondary text-primary-dark font-body font-semibold text-sm tracking-wide hover:bg-secondary-light transition-colors duration-300"
                    >
                      Contact to Enroll
                    </a>
                  </div>
                </div>

                {/* Right: Card Image */}
                <div className="flex-shrink-0 w-full max-w-[440px] lg:w-[440px]">
                  <div className="relative aspect-[16/10] drop-shadow-2xl">
                    <Image
                      src={tier.image}
                      alt={`${tier.name} Membership Card`}
                      fill
                      className="object-contain"
                      sizes="(max-width: 1024px) 90vw, 440px"
                      priority
                    />
                  </div>
                </div>
              </div>
            </Container>
          </div>
        </section>

        {/* ── Highlights ── */}
        {tier.highlights && tier.highlights.length > 0 && (
          <section className="section-padding bg-background">
            <Container>
              <ScrollReveal>
                <div className="text-center mb-12">
                  <div className="gold-accent-line mx-auto mb-6" />
                  <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground mb-4">
                    Key Highlights
                  </h2>
                  <p className="text-foreground-muted font-body max-w-xl mx-auto">
                    Everything included with your {tier.name} membership.
                  </p>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {tier.highlights.map((h, i) => (
                  <ScrollReveal key={h.title} delay={i * 100}>
                    <div className="group relative bg-white border border-border/50 p-6 lg:p-8 hover:border-secondary/40 hover:shadow-lg transition-all duration-500 h-full">
                      {/* Number */}
                      <span className="block text-5xl font-heading font-bold text-border/40 mb-4 group-hover:text-secondary/30 transition-colors duration-500">
                        0{i + 1}
                      </span>
                      <h3 className="font-heading text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                        {h.title}
                      </h3>
                      <p className="text-sm text-foreground-muted font-body leading-relaxed">
                        {h.desc}
                      </p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </Container>
          </section>
        )}

        {/* ── Stats Strip ── */}
        <section className="py-12 bg-primary">
          <Container>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
              <ScrollReveal delay={0}>
                <div>
                  <p className="text-4xl font-heading font-bold text-secondary mb-1">{tier.discount}</p>
                  <p className="text-sm font-body text-white/60 tracking-wide uppercase">Personal Discount</p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={100}>
                <div>
                  <p className="text-4xl font-heading font-bold text-secondary mb-1">{tier.stay}</p>
                  <p className="text-sm font-body text-white/60 tracking-wide uppercase">Complimentary Stay</p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={200}>
                <div>
                  <p className="text-4xl font-heading font-bold text-secondary mb-1">{tier.reward}</p>
                  <p className="text-sm font-body text-white/60 tracking-wide uppercase">Referral Reward</p>
                </div>
              </ScrollReveal>
            </div>
          </Container>
        </section>

        {/* ── Perks ── */}
        {tier.perks && tier.perks.length > 0 && (
          <section className="section-padding bg-surface">
            <Container>
              <div className="max-w-4xl mx-auto">
                <ScrollReveal>
                  <div className="text-center mb-12">
                    <div className="gold-accent-line mx-auto mb-6" />
                    <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground mb-4">
                      Exclusive Perks
                    </h2>
                    <p className="text-foreground-muted font-body max-w-xl mx-auto">
                      As a {tier.name} member, you gain access to an array of premium privileges.
                    </p>
                  </div>
                </ScrollReveal>

                <div className="grid gap-4">
                  {tier.perks.map((perk, i) => (
                    <ScrollReveal key={i} delay={i * 60}>
                      <div className="flex items-start gap-4 p-5 bg-white border border-border/50 hover:border-secondary/30 transition-all duration-300 group">
                        {/* Check icon */}
                        <div className="flex-shrink-0 w-8 h-8 bg-primary/5 flex items-center justify-center rounded-full group-hover:bg-primary/10 transition-colors duration-300">
                          <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                        </div>
                        <p className="text-sm sm:text-base text-foreground-muted font-body leading-relaxed pt-1">
                          {perk}
                        </p>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </Container>
          </section>
        )}

        {/* ── Tier Navigation ── */}
        <section className="py-16 bg-background border-t border-border/50">
          <Container>
            <ScrollReveal>
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                {prevTier ? (
                  <Link
                    href={localePath(`/membership/${prevTier.name.toLowerCase()}`)}
                    className="group flex items-center gap-3 text-foreground-muted hover:text-primary transition-colors duration-300"
                  >
                    <svg className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                    </svg>
                    <div>
                      <p className="text-xs font-body text-foreground-muted/60 uppercase tracking-wide">Previous Tier</p>
                      <p className="text-base font-heading font-semibold">{prevTier.name}</p>
                    </div>
                  </Link>
                ) : <div />}

                <Link
                  href={localePath("/membership")}
                  className="px-6 py-2.5 border border-border text-sm font-body font-medium text-foreground-muted hover:border-primary hover:text-primary transition-colors duration-300"
                >
                  All Memberships
                </Link>

                {nextTier ? (
                  <Link
                    href={localePath(`/membership/${nextTier.name.toLowerCase()}`)}
                    className="group flex items-center gap-3 text-foreground-muted hover:text-primary transition-colors duration-300"
                  >
                    <div className="text-right">
                      <p className="text-xs font-body text-foreground-muted/60 uppercase tracking-wide">Next Tier</p>
                      <p className="text-base font-heading font-semibold">{nextTier.name}</p>
                    </div>
                    <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                ) : <div />}
              </div>
            </ScrollReveal>
          </Container>
        </section>

        {/* ── CTA ── */}
        <section className="py-20 bg-primary relative overflow-hidden">
          <div className="grain-overlay" />
          <Container>
            <ScrollReveal>
              <div className="relative z-10 text-center max-w-2xl mx-auto">
                <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-white mb-4">
                  Ready to Join the {tier.name} Tier?
                </h2>
                <p className="text-white/60 font-body mb-8 leading-relaxed">
                  Contact our membership team to secure your {tier.name} membership today and start
                  enjoying exclusive hospitality benefits.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a
                    href="tel:+8801339338386"
                    className="px-8 py-3 bg-secondary text-primary-dark font-body font-semibold text-sm tracking-wide hover:bg-secondary-light transition-colors duration-300"
                  >
                    Call Us to Enroll
                  </a>
                  <Link
                    href={localePath("/contact")}
                    className="px-8 py-3 border border-white/20 text-white font-body font-medium text-sm hover:bg-white/10 transition-colors duration-300"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
