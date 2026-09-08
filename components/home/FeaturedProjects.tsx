"use client"
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";

import { getProjects, getCompanyName } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";

export default function FeaturedProjects() {
  const { t, language, localePath } = useLanguage();
  const isBn = language === "bn";
  const projects = getProjects(language).slice(0, 4);

  return (
    <section className="section-padding bg-surface" id="projects">
      <Container>
        <ScrollReveal>
          <SectionHeading
            label={t.featuredProjects.label}
            title={t.featuredProjects.title}
            subtitle={t.featuredProjects.subtitle}
          />
        </ScrollReveal>

        {/* Projects Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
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
                      {t.featuredProjects.viewProject}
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

        {/* View All Projects Link */}
        <div className="mt-16 flex justify-center">
          <Link
            href={localePath("/projects")}
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-body font-medium transition-all hover:bg-primary/90 hover:-translate-y-1"
          >
            {t.featuredProjects.viewAllProjects}
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </Container>
    </section>
  );
}
