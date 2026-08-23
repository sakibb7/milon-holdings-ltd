"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageBanner from "@/components/ui/PageBanner";
import Container from "@/components/ui/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { getProjects } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";

const categories = ["All", "PROPERTY / LAND", "LAND SHARE", "HOTEL SHARE"];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const { language, localePath } = useLanguage();
  const projectsData = getProjects(language as "en" | "bn");

  const filtered =
    activeCategory === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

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

        {/* Filter + Grid */}
        <section className="section-padding bg-background">
          <Container>
            {/* Category Filter */}
            <div className="flex flex-wrap gap-3 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 text-sm font-body font-medium tracking-wide transition-all duration-300 cursor-pointer border ${
                    activeCategory === cat
                      ? "bg-primary text-white border-primary"
                      : "bg-transparent text-foreground-muted border-border hover:border-primary hover:text-primary"
                  }`}
                >
                  {cat === "All" ? "All Projects" : cat}
                </button>
              ))}
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {filtered.map((project, index) => (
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
                      <h3 className="font-heading text-2xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                        {project.name}
                      </h3>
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

            {/* Empty state */}
            {filtered.length === 0 && (
              <div className="text-center py-20">
                <p className="text-foreground-muted text-lg">
                  No projects found in this category.
                </p>
              </div>
            )}
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
