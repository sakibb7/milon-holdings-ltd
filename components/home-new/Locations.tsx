"use client";

import dhakaImg from "@/public/dhaka.jpg"
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function Locations() {
  const { t } = useLanguage();

  const locationsData = [
    {
      name: t.locations.items[0].name,
      categories: t.locations.items[0].categories,
      projects: 5,
      image: dhakaImg,
    },
    {
      name: t.locations.items[1].name,
      categories: t.locations.items[1].categories,
      projects: 3,
      image: dhakaImg,
    },
    {
      name: t.locations.items[2].name,
      categories: t.locations.items[2].categories,
      projects: 2,
      image: dhakaImg,
    }
  ];
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase mb-3 block">
              {t.locations.label}
            </span>
            <h2 className="text-3xl md:text-5xl font-heading text-[#1E293B]">
              {t.locations.title}
            </h2>
          </div>
          <p className="text-[#64748B] text-base md:text-lg max-w-sm text-left md:text-right">
            {t.locations.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {locationsData.map((location, index) => (
            <div
              key={index}
              className="group relative h-[400px] overflow-hidden rounded-2xl bg-gray-100 cursor-pointer shadow-sm hover:shadow-xl transition-shadow duration-500"
            >
              <div className="absolute inset-0">
                <Image
                  src={location.image}
                  alt={location.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-300"></div>

              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="transform transition-transform duration-500 translate-y-8 group-hover:translate-y-0">
                  <div className="mb-2 text-[#D4AF37] flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                    <h3 className="text-2xl font-heading text-white">
                      {location.name}
                    </h3>
                  </div>

                  <p className="text-gray-300 text-sm mb-4">
                    {location.projects} {location.projects > 1 ? t.locations.projectsSuffixPlural : t.locations.projectsSuffixSingle}
                  </p>

                  <div className="flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {location.categories.map((cat) => (
                      <span
                        key={cat}
                        className="text-[10px] uppercase tracking-wider text-white bg-white/20 backdrop-blur-md border border-white/30 px-3 py-1 font-medium"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
