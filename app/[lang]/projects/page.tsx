"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageBanner from "@/components/ui/PageBanner";
import Container from "@/components/ui/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import {
  getProjects,
  getCompanyName,
  companyDirectory,
} from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";

type StatusFilter = "all" | "ongoing" | "completed";

export default function ProjectsPage() {
  const { language, localePath } = useLanguage();
  const allProjects = getProjects(language as "en" | "bn");
  const isBn = language === "bn";

  const [companyFilter, setCompanyFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

  /* ---- derive the unique companies that actually have projects ---- */
  const companiesWithProjects = useMemo(() => {
    const projectCompanyIds = new Set(allProjects.map((p) => p.company));
    return companyDirectory.filter((c) => projectCompanyIds.has(c.id));
  }, [allProjects]);

  /* ---- filtered list ---- */
  const filteredProjects = useMemo(() => {
    return allProjects.filter((project) => {
      const matchCompany =
        companyFilter === "all" || project.company === companyFilter;

      const statusLower = project.status.toLowerCase();
      const matchStatus =
        statusFilter === "all" ||
        (statusFilter === "ongoing" &&
          (statusLower === "ongoing" || statusLower === "চলমান")) ||
        (statusFilter === "completed" &&
          (statusLower === "completed" ||
            statusLower === "complete" ||
            statusLower === "সম্পন্ন"));

      return matchCompany && matchStatus;
    });
  }, [allProjects, companyFilter, statusFilter]);

  const activeBtn =
    "bg-primary text-white shadow-md";
  const inactiveBtn =
    "bg-white text-foreground-muted border border-border/60 hover:border-primary/40 hover:text-primary";

  return (
    <>
      <Header />
      <main>
        <PageBanner
          title={isBn ? "আমাদের প্রকল্পসমূহ" : "Our Projects"}
          subtitle={
            isBn
              ? "বাংলাদেশ জুড়ে আমাদের প্রিমিয়াম প্রপার্টি, ল্যান্ড-শেয়ার এবং হোটেল-শেয়ার বিনিয়োগের সুযোগসমূহ অন্বেষণ করুন।"
              : "Explore our portfolio of premium property, land-share, and hotel-share investment opportunities across Bangladesh."
          }
          backgroundImage="/images/hero-1.png"
          breadcrumbs={[
            { label: isBn ? "হোম" : "Home", href: localePath("/") },
            { label: isBn ? "প্রকল্পসমূহ" : "Projects" },
          ]}
        />

        {/* Filters + Project Grid */}
        <section className="section-padding bg-background">
          <Container>
            {/* ── Filter Bar ── */}
            <div className="mb-12 space-y-6">
              {/* Company Filter */}
              <div>
                <p className="text-xs font-body font-semibold text-foreground-muted/70 uppercase tracking-widest mb-3">
                  {isBn ? "কোম্পানি অনুসারে" : "Filter by Company"}
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setCompanyFilter("all")}
                    className={`px-4 py-2 text-sm font-body font-medium rounded-sm transition-all duration-300 cursor-pointer ${companyFilter === "all" ? activeBtn : inactiveBtn
                      }`}
                  >
                    {isBn ? "সব" : "All"}
                  </button>
                  {companiesWithProjects.map((company) => (
                    <button
                      key={company.id}
                      onClick={() => setCompanyFilter(company.id)}
                      className={`px-4 py-2 text-sm font-body font-medium rounded-sm transition-all duration-300 cursor-pointer ${companyFilter === company.id ? activeBtn : inactiveBtn
                        }`}
                    >
                      {isBn ? company.nameBn : company.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Status Filter */}
              <div>
                <p className="text-xs font-body font-semibold text-foreground-muted/70 uppercase tracking-widest mb-3">
                  {isBn ? "অবস্থা অনুসারে" : "Filter by Status"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { key: "all", labelEn: "All", labelBn: "সব" },
                      { key: "ongoing", labelEn: "Ongoing", labelBn: "চলমান" },
                      {
                        key: "completed",
                        labelEn: "Completed",
                        labelBn: "সম্পন্ন",
                      },
                    ] as const
                  ).map(({ key, labelEn, labelBn }) => (
                    <button
                      key={key}
                      onClick={() => setStatusFilter(key)}
                      className={`px-4 py-2 text-sm font-body font-medium rounded-sm transition-all duration-300 cursor-pointer ${statusFilter === key ? activeBtn : inactiveBtn
                        }`}
                    >
                      {isBn ? labelBn : labelEn}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Results Count ── */}
            <p className="text-sm text-foreground-muted mb-8 font-body">
              {isBn
                ? `মোট ${filteredProjects.length}টি প্রকল্প পাওয়া গেছে`
                : `Showing ${filteredProjects.length} project${filteredProjects.length !== 1 ? "s" : ""}`}
            </p>

            {/* ── Projects Grid ── */}
            {filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {filteredProjects.map((project, index) => (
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
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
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
                          <span className="italic">
                            {isBn ? "একটি প্রকল্প" : "a project of"}
                          </span>
                          <span className="font-semibold text-secondary-dark not-italic">
                            {getCompanyName(
                              project.company,
                              language as "en" | "bn"
                            )}
                          </span>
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
                            {isBn ? "বিস্তারিত" : "View Details"}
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
              /* Empty state when filters match nothing */
              <div className="border border-dashed border-border/70 bg-white/50 py-16 px-8 text-center">
                <div className="w-14 h-14 mx-auto mb-5 bg-primary/5 flex items-center justify-center rounded-full">
                  <svg
                    className="w-7 h-7 text-primary/40"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                    />
                  </svg>
                </div>
                <p className="text-foreground-muted text-sm font-medium tracking-wide">
                  {isBn
                    ? "এই ফিল্টার অনুসারে কোনো প্রকল্প পাওয়া যায়নি।"
                    : "No projects match the selected filters."}
                </p>
                <button
                  onClick={() => {
                    setCompanyFilter("all");
                    setStatusFilter("all");
                  }}
                  className="mt-4 text-sm text-primary font-medium hover:underline cursor-pointer"
                >
                  {isBn ? "সব ফিল্টার মুছুন" : "Clear all filters"}
                </button>
              </div>
            )}
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
