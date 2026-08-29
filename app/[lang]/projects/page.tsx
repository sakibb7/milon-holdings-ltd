"use client";

import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageBanner from "@/components/ui/PageBanner";
import Container from "@/components/ui/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { getProjectsByCompany, getCompanyName } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";

export default function ProjectsPage() {
  const { language, localePath } = useLanguage();
  const companies = getProjectsByCompany(language as "en" | "bn");

  return (
    <>
      <Header />
      <main>
        <PageBanner
          title="Our Projects"
          subtitle="Explore our portfolio of premium property, land-share, and hotel-share investment opportunities across Bangladesh."
          backgroundImage="/images/hero-1.png"
          breadcrumbs={[
            { label: "Home", href: localePath("/") },
            { label: "Projects" },
          ]}
        />

        {/* Company-grouped projects */}
        <section className="section-padding bg-background">
          <Container>
            <div className="space-y-20">
              {companies.map((company, companyIndex) => (
                <ScrollReveal key={company.id} delay={companyIndex * 100}>
                  <div className="relative">
                    {/* Company Header */}
                    <div className="mb-10">
                      <div className="flex items-center gap-4 mb-3">

                        <div className="flex-shrink-0 w-10 h-10 bg-primary/10 flex items-center justify-center rounded-sm">
                          <svg
                            className="w-5 h-5 text-primary"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={1.5}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z"
                            />
                          </svg>
                        </div>
                        <h2 className="font-heading text-2xl md:text-3xl font-semibold text-foreground tracking-tight">
                          {company.name}
                        </h2>
                      </div>

                      <div className="ml-14 h-[2px] bg-gradient-to-r from-primary/60 via-primary/20 to-transparent max-w-md" />
                    </div>

                    {/* Projects Grid or Coming Soon */}
                    {company.projects.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 ml-0 md:ml-14">
                        {company.projects.map((project, index) => (
                          <ScrollReveal key={project.id} delay={index * 80}>
                            <Link
                              href={localePath(`/project/${project.id}`)}
                              className="group block relative overflow-hidden bg-white border border-border/50 hover:border-secondary/30 transition-all duration-500"
                            >
                              {/* Image */}
                              <div className="relative h-[260px] overflow-hidden">
                                <Image
                                  src={project.image}
                                  alt={project.name}
                                  fill
                                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                                  sizes="(max-width: 768px) 100vw, 50vw"
                                />
                                {/* Status badge */}
                                <span className="absolute top-4 left-4 bg-primary/90 text-white text-xs font-body font-medium px-3 py-1.5 tracking-wide">
                                  {project.status}
                                </span>
                                {/* Category badge */}
                                <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-primary text-xs font-body font-semibold px-3 py-1.5 tracking-wide">
                                  {project.category}
                                </span>
                              </div>

                              {/* Content */}
                              <div className="p-6 lg:p-8">
                                <h3 className="font-heading text-2xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                                  {project.name}
                                </h3>
                                <p className="text-xs font-body text-foreground-muted/70 mb-2 flex items-center gap-1.5 flex-wrap">
                                  <span className="text-foreground-muted/40">—</span>
                                  <span className="italic">a product of</span>
                                  <span className="font-semibold text-secondary-dark not-italic">{getCompanyName(project.company, language as "en" | "bn")}</span>
                                </p>
                                <p className="text-sm text-foreground-muted flex items-center gap-1.5 mb-3">
                                  <svg
                                    className="w-3.5 h-3.5 flex-shrink-0"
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
                                <p className="text-sm text-foreground-muted leading-relaxed mb-4 line-clamp-2">
                                  {project.description}
                                </p>
                                <div className="flex items-center justify-between pt-4 border-t border-border/50">
                                  <span className="text-base font-semibold text-primary">
                                    {project.price}
                                  </span>
                                  <span className="inline-flex items-center gap-2 text-sm text-secondary font-body font-medium transition-all duration-300 group-hover:gap-3">
                                    View Details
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
                        ))}
                      </div>
                    ) : (
                      /* Coming Soon state for companies with no projects yet */
                      <div className="ml-0 md:ml-14">
                        <div className="border border-dashed border-border/70 bg-white/50 py-12 px-8 text-center">
                          <div className="w-12 h-12 mx-auto mb-4 bg-primary/5 flex items-center justify-center rounded-full">
                            <svg
                              className="w-6 h-6 text-primary/40"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={1.5}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                              />
                            </svg>
                          </div>
                          <p className="text-foreground-muted text-sm font-medium tracking-wide uppercase">
                            Coming Soon
                          </p>
                          <p className="text-foreground-muted/60 text-sm mt-1">
                            Projects under this company will be announced shortly.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
