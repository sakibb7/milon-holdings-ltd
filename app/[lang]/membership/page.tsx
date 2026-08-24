"use client";

import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageBanner from "@/components/ui/PageBanner";
import Container from "@/components/ui/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { bayIconMemberships } from "@/data/membership";
import { useLanguage } from "@/context/LanguageContext";

/* Tier‑specific accent colors for the badge & hover ring */
const tierColors: Record<string, { bg: string; text: string; border: string; gradient: string }> = {
  Silver:    { bg: "bg-[#A8A9AD]/10", text: "text-[#71747A]",   border: "border-[#A8A9AD]/40", gradient: "from-[#C0C0C0] to-[#E8E8E8]" },
  Gold:      { bg: "bg-[#D4AF37]/10", text: "text-[#9A7B1A]",   border: "border-[#D4AF37]/40", gradient: "from-[#D4AF37] to-[#F5E6A3]" },
  Elite:     { bg: "bg-[#2C3E50]/10", text: "text-[#2C3E50]",   border: "border-[#2C3E50]/40", gradient: "from-[#2C3E50] to-[#4CA1AF]" },
  Signature: { bg: "bg-[#6C3483]/10", text: "text-[#6C3483]",   border: "border-[#6C3483]/40", gradient: "from-[#6C3483] to-[#A569BD]" },
  Royal:     { bg: "bg-[#1B2A6B]/10", text: "text-[#1B2A6B]",   border: "border-[#1B2A6B]/40", gradient: "from-[#1B2A6B] to-[#4169E1]" },
  Icon:      { bg: "bg-[#1A1A1A]/10", text: "text-[#1A1A1A]",   border: "border-[#C8A96B]/60", gradient: "from-[#1A1A1A] to-[#C8A96B]" },
};

export default function MembershipPage() {
  const { localePath } = useLanguage();

  return (
    <>
      <Header />
      <main>
        <PageBanner
          title="Bay Icon Memberships"
          subtitle="Unlock a world of luxury hospitality — choose the membership tier that matches your lifestyle and start enjoying exclusive privileges today."
          backgroundImage="/images/memberships/thebayicon.jpeg"
          breadcrumbs={[
            { label: "Home", href: localePath("/") },
            { label: "Memberships" },
          ]}
        />

        {/* ── Intro Section ── */}
        <section className="section-padding bg-background">
          <Container>
            <ScrollReveal>
              <div className="text-center max-w-3xl mx-auto mb-16">
                <div className="gold-accent-line mx-auto mb-6" />
                <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-5">
                  Choose Your Tier
                </h2>
                <p className="text-base sm:text-lg text-foreground-muted leading-relaxed">
                  From the accessible Silver gateway to the pinnacle Icon experience, each membership tier is
                  designed to deliver unmatched value, exclusive discounts, and complimentary luxury stays.
                </p>
              </div>
            </ScrollReveal>

            {/* ── Membership Grid ── */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {bayIconMemberships.map((tier, index) => {
                const color = tierColors[tier.name] ?? tierColors.Silver;

                return (
                  <ScrollReveal key={tier.name} delay={index * 100}>
                    <Link
                      href={localePath(`/membership/${tier.name.toLowerCase()}`)}
                      className={`group block relative overflow-hidden bg-white border border-border/50 hover:border-secondary/40 transition-all duration-500 hover:shadow-xl hover:-translate-y-1`}
                    >
                      {/* Card Image */}
                      <div className="relative h-[220px] overflow-hidden bg-gradient-to-br from-surface-muted to-surface">
                        <Image
                          src={tier.image}
                          alt={`${tier.name} Membership Card`}
                          fill
                          className="object-contain p-4 transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                        {/* Badge */}
                        {tier.badge && (
                          <span className={`absolute top-4 right-4 text-xs font-body font-bold tracking-widest px-3 py-1.5 rounded-sm ${color.bg} ${color.text} ${color.border} border`}>
                            {tier.badge}
                          </span>
                        )}
                      </div>

                      {/* Content */}
                      <div className="p-6 lg:p-8">
                        {/* Tier name + price */}
                        <div className="flex items-baseline justify-between mb-2">
                          <h3 className="font-heading text-2xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                            {tier.name}
                          </h3>
                          <div className="text-right">
                            <span className="text-2xl font-heading font-bold text-primary">${tier.amount}</span>
                          </div>
                        </div>

                        {/* Tagline */}
                        <p className="text-sm text-foreground-muted leading-relaxed mb-5">
                          {tier.tagline}
                        </p>

                        {/* Key Stats Row */}
                        <div className="grid grid-cols-3 gap-3 mb-5">
                          <div className="text-center p-2.5 bg-surface-muted rounded-sm">
                            <p className="text-xs text-foreground-muted font-body mb-0.5">Discount</p>
                            <p className="text-sm font-semibold text-primary font-body">{tier.discount}</p>
                          </div>
                          <div className="text-center p-2.5 bg-surface-muted rounded-sm">
                            <p className="text-xs text-foreground-muted font-body mb-0.5">Stay</p>
                            <p className="text-sm font-semibold text-primary font-body">{tier.stay}</p>
                          </div>
                          <div className="text-center p-2.5 bg-surface-muted rounded-sm">
                            <p className="text-xs text-foreground-muted font-body mb-0.5">Reward</p>
                            <p className="text-sm font-semibold text-primary font-body">{tier.reward}</p>
                          </div>
                        </div>

                        {/* CTA */}
                        <div className="flex items-center justify-between pt-4 border-t border-border/50">
                          <span className="text-sm font-body text-foreground-muted">View Details</span>
                          <span className="inline-flex items-center gap-2 text-sm text-secondary font-body font-medium transition-all duration-300 group-hover:gap-3">
                            Explore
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
                      </div>
                    </Link>
                  </ScrollReveal>
                );
              })}
            </div>
          </Container>
        </section>

        {/* ── Comparison Quick Glance ── */}
        <section className="section-padding bg-primary">
          <Container>
            <ScrollReveal>
              <div className="text-center mb-12">
                <div className="gold-accent-line mx-auto mb-6" />
                <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-white mb-4">
                  Quick Comparison
                </h2>
                <p className="text-white/60 font-body max-w-xl mx-auto">
                  See all tiers at a glance — find the perfect fit for your lifestyle.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left">
                  <thead>
                    <tr className="border-b border-white/15">
                      <th className="py-4 px-4 text-sm font-body font-semibold text-secondary tracking-wide">Tier</th>
                      <th className="py-4 px-4 text-sm font-body font-semibold text-secondary tracking-wide">Investment</th>
                      <th className="py-4 px-4 text-sm font-body font-semibold text-secondary tracking-wide">Discount</th>
                      <th className="py-4 px-4 text-sm font-body font-semibold text-secondary tracking-wide">Complimentary Stay</th>
                      <th className="py-4 px-4 text-sm font-body font-semibold text-secondary tracking-wide">Referral Reward</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bayIconMemberships.map((tier, i) => (
                      <tr
                        key={tier.name}
                        className={`border-b border-white/8 transition-colors duration-300 hover:bg-white/5 ${i === bayIconMemberships.length - 1 ? "border-b-0" : ""}`}
                      >
                        <td className="py-4 px-4">
                          <Link
                            href={localePath(`/membership/${tier.name.toLowerCase()}`)}
                            className="font-heading text-lg font-semibold text-white hover:text-secondary transition-colors"
                          >
                            {tier.name}
                          </Link>
                        </td>
                        <td className="py-4 px-4 text-sm font-body text-white/80">${tier.amount}</td>
                        <td className="py-4 px-4 text-sm font-body text-white/80">{tier.discount}</td>
                        <td className="py-4 px-4 text-sm font-body text-white/80">{tier.stay}</td>
                        <td className="py-4 px-4 text-sm font-body text-white/80">{tier.reward}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ScrollReveal>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
