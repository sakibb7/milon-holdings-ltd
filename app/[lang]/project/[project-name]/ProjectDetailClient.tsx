"use client";

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";
import PhotoGallery from "@/components/ui/PhotoGallery";
import VideoGallery from "@/components/ui/VideoGallery";
import { getProjects, getCompanyName } from "@/data/projects";
import { bayIconMemberships } from "@/data/membership";
import { useLanguage } from "@/context/LanguageContext";

/* Tier-specific accent colors for the membership cards section */
const membershipTierColors: Record<string, { gradient: string; badgeBg: string; badgeText: string }> = {
  Silver: { gradient: "from-[#C0C0C0]/10 to-[#E8E8E8]/5", badgeBg: "bg-[#A8A9AD]/15", badgeText: "text-[#71747A]" },
  Gold: { gradient: "from-[#D4AF37]/10 to-[#F5E6A3]/5", badgeBg: "bg-[#D4AF37]/15", badgeText: "text-[#9A7B1A]" },
  Elite: { gradient: "from-[#2C3E50]/10 to-[#4CA1AF]/5", badgeBg: "bg-[#2C3E50]/15", badgeText: "text-[#2C3E50]" },
  Signature: { gradient: "from-[#6C3483]/10 to-[#A569BD]/5", badgeBg: "bg-[#6C3483]/15", badgeText: "text-[#6C3483]" },
  Royal: { gradient: "from-[#1B2A6B]/10 to-[#4169E1]/5", badgeBg: "bg-[#1B2A6B]/15", badgeText: "text-[#1B2A6B]" },
  Icon: { gradient: "from-[#1A1A1A]/10 to-[#C8A96B]/5", badgeBg: "bg-[#1A1A1A]/15", badgeText: "text-[#1A1A1A]" },
};

interface ProjectDetailClientProps {
  projectName: string;
}

export default function ProjectDetailClient({ projectName }: ProjectDetailClientProps) {
  const { language, localePath } = useLanguage();
  const projectsData = getProjects(language as "en" | "bn");

  const project = projectsData.find((p) => p.id === projectName);

  if (!project) {
    notFound();
  }

  const relatedProjects = projectsData.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="relative min-h-[440px] sm:min-h-[520px] flex items-end overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src={project.image}
              alt={project.name}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/20" />
            <div className="grain-overlay" />
          </div>

          <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 pb-14 sm:pb-20 pt-32 sm:pt-40">
            {/* Breadcrumbs */}
            {/* <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="flex items-center gap-2 text-sm font-body text-white/50">
                <li className="flex items-center gap-2">
                  <Link
                    href={localePath("/")}
                    className="hover:text-secondary transition-colors duration-300"
                  >
                    Home
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <svg
                    className="w-3.5 h-3.5 text-white/30"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.25 4.5l7.5 7.5-7.5 7.5"
                    />
                  </svg>
                  <Link
                    href={localePath("/projects")}
                    className="hover:text-secondary transition-colors duration-300"
                  >
                    Projects
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <svg
                    className="w-3.5 h-3.5 text-white/30"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.25 4.5l7.5 7.5-7.5 7.5"
                    />
                  </svg>
                  <span className="text-white/80">{project.name}</span>
                </li>
              </ol>
            </nav> */}

            {/* Category & Status */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="bg-secondary/90 text-black text-xs font-body font-semibold px-3 py-1.5 tracking-[0.15em] uppercase">
                {project.category}
              </span>
              <span className="bg-white/15 backdrop-blur-sm text-white text-xs font-body font-medium px-3 py-1.5 tracking-wide border border-white/20">
                {project.status}
              </span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight max-w-3xl">
              {project.name}
            </h1>

            <p className="mt-2 text-sm sm:text-base font-body text-white/50 flex items-center gap-2 flex-wrap">
              <span className="text-white/25">—</span>
              <span className="italic">a project of</span>
              <span className="font-semibold text-secondary not-italic">{getCompanyName(project.company, language as "en" | "bn")}</span>
            </p>

            <p className="mt-3 text-base sm:text-lg text-white/60 flex items-center gap-2 font-body">
              <svg
                className="w-4 h-4 flex-shrink-0"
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
              {project.location}
            </p>

            <div className="gold-accent-line mt-6" />
          </div>
        </section>

        {/* Details */}
        <section className="section-padding bg-background">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
              {/* Main Content — 2 cols */}
              <div className="lg:col-span-2">
                <ScrollReveal>
                  <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground mb-6">
                    {language === "bn" ? "প্রকল্প সম্পর্কে" : "Project Overview"}
                  </h2>
                  <p className="text-foreground-muted leading-relaxed text-base sm:text-lg">
                    {project.longDescription}
                  </p>
                </ScrollReveal>

                {/* Highlights */}
                {project.highlights && project.highlights.length > 0 && (
                  <ScrollReveal delay={100}>
                    <div className="mt-12">
                      <h3 className="font-heading text-2xl font-semibold text-foreground mb-6">
                        {language === "bn" ? "বিশেষ বৈশিষ্ট্য" : "Project Highlights"}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {project.highlights.map((highlight, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-3 p-4 bg-surface border border-border/50 transition-all duration-300 hover:border-secondary/40"
                          >
                            <svg
                              className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={2}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                              />
                            </svg>
                            <span className="text-sm text-foreground font-body font-medium">
                              {highlight}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </ScrollReveal>
                )}

                {/* Facilities */}
                {project.features && project.features.length > 0 && (
                  <ScrollReveal delay={150}>
                    <div className="mt-12">
                      <h3 className="font-heading text-2xl font-semibold text-foreground mb-6">
                        {language === "bn" ? "সুবিধাসমূহ" : "Facilities"}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {project.features.map((feature, i) => (
                          <div key={i} className="flex items-center gap-3 py-2">
                            <svg
                              className="w-4 h-4 text-secondary flex-shrink-0"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={2}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                              />
                            </svg>
                            <span className="text-sm text-foreground-muted font-body">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </ScrollReveal>
                )}

                {/* Video Gallery */}
                {project.videos && project.videos.length > 0 && (
                  <ScrollReveal delay={200}>
                    <div className="mt-12 mb-12">
                      <h3 className="font-heading text-2xl font-semibold text-foreground mb-6">
                        {language === "bn" ? "প্রকল্পের ভিডিও" : "Video Gallery"}
                      </h3>
                      <VideoGallery videos={project.videos} />
                    </div>
                  </ScrollReveal>
                )}

                {/* Photo Gallery */}
                {project.gallery && project.gallery.length > 0 && (
                  <ScrollReveal delay={250}>
                    <div className="mb-12 mt-12">
                      <h3 className="font-heading text-2xl font-semibold text-foreground mb-6">
                        {language === "bn" ? "গ্যালারি" : "Photo Gallery"}
                      </h3>
                      <PhotoGallery photos={project.gallery} initialCount={6} />
                    </div>
                  </ScrollReveal>
                )}
              </div>

              {/* Sidebar — 1 col */}
              <div className="lg:col-span-1">
                <ScrollReveal delay={100}>
                  <div className="sticky top-28 bg-surface border border-border/50 p-6 lg:p-8">
                    <h3 className="font-heading text-xl font-semibold text-foreground mb-6">
                      {language === "bn" ? "প্রকল্পের তথ্য" : "Project Info"}
                    </h3>

                    <div className="space-y-5">
                      {project.projectInfo?.map((info, i) => (
                        <div key={i} className={`flex justify-between items-start pb-4 ${i !== (project.projectInfo?.length || 0) - 1 ? 'border-b border-border/50' : ''}`}>
                          <span className="text-sm text-foreground-muted font-body">
                            {info.label}
                          </span>
                          <span className="text-sm font-semibold text-foreground font-body text-right max-w-[180px]">
                            {info.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    {project.id.includes('bay-icon') && (
                      <div className="mt-8 bg-gradient-to-br from-[#a7893f] to-[#8d6f19] p-6 text-center shadow-lg">
                        <h3 className="font-heading text-xl font-bold text-white mb-2">
                          {language === "bn" ? "বে আইকন ক্লাব" : "Bay Icon Club"}
                        </h3>
                        <p className="text-sm text-white/90 mb-6 font-body">
                          {language === "bn" ? "আমাদের এক্সক্লুসিভ মেম্বারশিপ ও প্রিমিয়াম সুবিধাগুলো সম্পর্কে বিস্তারিত জানুন।" : "Learn more about our exclusive membership and premium benefits."}
                        </p>
                        <Link
                          href={localePath("/membership")}
                          className="inline-flex items-center justify-center w-full px-5 py-3 bg-white text-[#8d6f19] font-body font-bold hover:bg-gray-50 transition-colors"
                        >
                          {language === "bn" ? "মেম্বারশিপ কার্ড দেখুন" : "View Membership Cards"}
                        </Link>
                      </div>
                    )}

                    <div className="mt-8 space-y-3">
                      <Button
                        href={project.href}
                        variant="primary"
                        size="large"
                        className="w-full justify-center"
                        showArrow
                      >
                        {project.ctaText || (language === "bn" ? "বিস্তারিত দেখুন" : "Explore Project")}
                      </Button>
                      <Button
                        href={localePath("/contact")}
                        variant="outline"
                        size="large"
                        className="w-full justify-center"
                      >
                        {project.ctaSecondaryText || (language === "bn" ? "পরামর্শকের সাথে কথা বলুন" : "Talk to an Advisor")}
                      </Button>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </Container>
        </section>


        {/* ── Bay Icon Membership Cards Section ── */}
        {project.id.includes('bay-icon') && (
          <section className="section-padding bg-primary relative overflow-hidden">
            <div className="grain-overlay" />
            <Container>
              {/* Header */}
              <ScrollReveal>
                <div className="relative z-10 text-center max-w-3xl mx-auto mb-16">
                  <span className="inline-block text-xs font-body font-semibold tracking-[0.25em] uppercase text-secondary mb-4">
                    EXCLUSIVE TO BAY ICON
                  </span>
                  <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-5">
                    Discover Our Membership Cards
                  </h2>
                  <p className="text-base sm:text-lg text-white/60 leading-relaxed font-body">
                    Unlock exclusive hospitality privileges with Bay Icon membership — from generous discounts
                    and complimentary stays to premium referral rewards. Choose the tier that fits your lifestyle.
                  </p>
                </div>
              </ScrollReveal>

              {/* Membership Cards Grid */}
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 mb-14">
                {bayIconMemberships.map((mem, i) => {
                  const colors = membershipTierColors[mem.name] ?? membershipTierColors.Silver;
                  return (
                    <ScrollReveal key={mem.name} delay={i * 80}>
                      <Link
                        href={localePath(`/membership/${mem.name.toLowerCase()}`)}
                        className="group block relative bg-white/[0.04] backdrop-blur-sm border border-white/10 hover:border-secondary/40 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl overflow-hidden"
                      >
                        {/* Card Image */}
                        <div className={`relative h-[180px] bg-gradient-to-br ${colors.gradient} overflow-hidden`}>
                          <Image
                            src={mem.image}
                            alt={`${mem.name} Membership Card`}
                            fill
                            className="object-contain p-3 transition-transform duration-700 group-hover:scale-105"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                          {/* Badge */}
                          {mem.badge && (
                            <span className={`absolute top-3 right-3 text-[10px] font-body font-bold tracking-[0.15em] px-2.5 py-1 border border-white/20 bg-white/10 backdrop-blur-sm text-white/80`}>
                              {mem.badge}
                            </span>
                          )}
                        </div>

                        {/* Content */}
                        <div className="p-5">
                          <div className="flex items-baseline justify-between mb-2">
                            <h3 className="font-heading text-xl font-semibold text-white group-hover:text-secondary transition-colors duration-300">
                              {mem.name}
                            </h3>
                            <span className="text-xl font-heading font-bold text-secondary">${mem.amount}</span>
                          </div>
                          <p className="text-xs text-white/50 font-body leading-relaxed mb-4">
                            {mem.tagline}
                          </p>

                          {/* Stats Row */}
                          <div className="grid grid-cols-3 gap-2 mb-4">
                            <div className="text-center p-2 bg-white/[0.05] border border-white/[0.08] rounded-sm">
                              <p className="text-[10px] text-white/40 font-body mb-0.5">Discount</p>
                              <p className="text-sm font-semibold text-secondary font-body">{mem.discount}</p>
                            </div>
                            <div className="text-center p-2 bg-white/[0.05] border border-white/[0.08] rounded-sm">
                              <p className="text-[10px] text-white/40 font-body mb-0.5">Stay</p>
                              <p className="text-sm font-semibold text-secondary font-body">{mem.stay}</p>
                            </div>
                            <div className="text-center p-2 bg-white/[0.05] border border-white/[0.08] rounded-sm">
                              <p className="text-[10px] text-white/40 font-body mb-0.5">Reward</p>
                              <p className="text-sm font-semibold text-secondary font-body">{mem.reward}</p>
                            </div>
                          </div>

                          {/* CTA */}
                          <div className="flex items-center justify-between pt-3 border-t border-white/[0.08]">
                            <span className="text-xs font-body text-white/40">View Details</span>
                            <span className="inline-flex items-center gap-1.5 text-xs text-secondary font-body font-medium transition-all duration-300 group-hover:gap-2.5">
                              Explore
                              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                              </svg>
                            </span>
                          </div>
                        </div>
                      </Link>
                    </ScrollReveal>
                  );
                })}
              </div>

              {/* Comparison Table */}
              <ScrollReveal delay={150}>
                <div className="relative z-10 overflow-x-auto mb-12">
                  <table className="w-full min-w-[640px] text-left">
                    <thead>
                      <tr className="border-b border-white/15">
                        <th className="py-4 px-4 text-sm font-body font-semibold text-secondary tracking-wide">Tier</th>
                        <th className="py-4 px-4 text-sm font-body font-semibold text-secondary tracking-wide">Investment</th>
                        <th className="py-4 px-4 text-sm font-body font-semibold text-secondary tracking-wide">Discount</th>
                        <th className="py-4 px-4 text-sm font-body font-semibold text-secondary tracking-wide">Stay</th>
                        <th className="py-4 px-4 text-sm font-body font-semibold text-secondary tracking-wide">Reward</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bayIconMemberships.map((mem, i) => (
                        <tr
                          key={mem.name}
                          className={`border-b border-white/8 transition-colors duration-300 hover:bg-white/5 ${i === bayIconMemberships.length - 1 ? "border-b-0" : ""}`}
                        >
                          <td className="py-3.5 px-4">
                            <Link
                              href={localePath(`/membership/${mem.name.toLowerCase()}`)}
                              className="font-heading text-base font-semibold text-white hover:text-secondary transition-colors"
                            >
                              {mem.name}
                            </Link>
                          </td>
                          <td className="py-3.5 px-4 text-sm font-body text-white/70">${mem.amount}</td>
                          <td className="py-3.5 px-4 text-sm font-body text-white/70">{mem.discount}</td>
                          <td className="py-3.5 px-4 text-sm font-body text-white/70">{mem.stay}</td>
                          <td className="py-3.5 px-4 text-sm font-body text-white/70">{mem.reward}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </ScrollReveal>

              {/* CTA */}
              <ScrollReveal delay={200}>
                <div className="relative z-10 text-center">
                  <Link
                    href={localePath("/membership")}
                    className="inline-flex items-center gap-3 px-10 py-4 bg-secondary text-primary-dark font-body font-bold text-sm tracking-wide hover:bg-secondary-light transition-all duration-300 hover:gap-4"
                  >
                    Explore All Memberships
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </ScrollReveal>
            </Container>
          </section>
        )}

        {/* Related Projects */}
        {/* {relatedProjects.length > 0 && (
          <section className="section-padding bg-surface">
            <Container>
              <ScrollReveal>
                <div className="flex flex-col gap-4 mb-12">
                  <span className="text-xs font-body font-semibold tracking-[0.2em] uppercase text-secondary">
                    MORE OPPORTUNITIES
                  </span>
                  <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground">
                    Related Projects
                  </h2>
                  <div className="gold-accent-line mt-2" />
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedProjects.map((related, index) => (
                  <ScrollReveal key={related.id} delay={index * 100}>
                    <Link
                      href={`/project/${related.id}`}
                      className="group block overflow-hidden bg-white border border-border/50 hover:border-secondary/30 transition-all duration-500"
                    >
                      <div className="relative h-[200px] overflow-hidden">
                        <Image
                          src={related.image}
                          alt={related.name}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                        <span className="absolute top-3 left-3 bg-primary/90 text-white text-xs font-body font-medium px-2.5 py-1 tracking-wide">
                          {related.status}
                        </span>
                      </div>
                      <div className="p-5">
                        <span className="text-xs font-body font-semibold tracking-[0.15em] text-secondary uppercase">
                          {related.category}
                        </span>
                        <h3 className="font-heading text-lg font-semibold text-foreground mt-1 mb-2 group-hover:text-primary transition-colors duration-300">
                          {related.name}
                        </h3>
                        <span className="inline-flex items-center gap-2 text-sm text-secondary font-body font-medium transition-all duration-300 group-hover:gap-3">
                          View Project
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
                    </Link>
                  </ScrollReveal>
                ))}
              </div>
            </Container>
          </section>
        )} */}
      </main>
      <Footer />
    </>
  );
}
