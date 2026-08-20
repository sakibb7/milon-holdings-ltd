"use client";

import Image from "next/image";
import Link from "next/link";
import { getProjects } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";

export default function FeaturedProjects() {
  const { language } = useLanguage();
  const projects = getProjects(language as "en" | "bn");

  return (
    <section className="py-24 bg-white" id="projects">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-12 lg:px-20">

        <div className="text-center mb-20">
          <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase mb-4 block">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-heading text-[#1E293B] mb-6">
            Featured Opportunities
          </h2>
          <p className="text-[#64748B] text-lg max-w-2xl mx-auto">
            Explore selected projects from the Milon Holdings portfolio, crafted for exceptional value and growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-x-12 lg:gap-y-16">
          {projects.map((project, index) => (
            <Link
              key={index}
              href={project.href}
              className="group flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden mb-6 bg-[#F8F9FA]">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute top-4 left-4 bg-[#FFFFFF] px-4 py-2 text-xs font-semibold tracking-wide text-[#1E293B] uppercase shadow-sm">
                  {project.status}
                </div>
              </div>

              <div className="flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase">
                    {project.category}
                  </span>
                  <span className="text-sm font-medium text-[#64748B] flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                    {project.location}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-heading text-[#1E293B] mb-3 group-hover:text-[#D4AF37] transition-colors">
                  {project.name}
                </h3>

                <p className="text-[#64748B] leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="mt-auto pt-6 border-t border-[#E2E8F0] flex justify-between items-center">
                  <span className="text-lg font-heading font-medium text-[#1E293B]">
                    {project.price}
                  </span>
                  <span className="inline-flex items-center text-sm font-medium text-[#1E293B] group-hover:text-[#D4AF37] transition-colors uppercase tracking-wider">
                    View Details
                    <svg className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
