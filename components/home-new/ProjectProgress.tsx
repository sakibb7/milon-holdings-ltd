"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const phases = [
  { label: "Planning & Design", completed: true, date: "Completed" },
  { label: "Land Development", completed: true, date: "Completed" },
  { label: "Construction", completed: false, date: "In Progress" },
  { label: "Finishing Touches", completed: false, date: "Upcoming" },
  { label: "Handover", completed: false, date: "Expected 2026" },
];

export default function ProjectProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress(68);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="section-padding bg-surface relative overflow-hidden" id="progress">
      {/* Background abstract shapes for premium feel */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 lg:mb-24 animate-fade-up">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-secondary"></div>
            <span className="text-sm font-semibold tracking-[0.2em] text-secondary uppercase">
              Project Updates
            </span>
            <div className="h-[1px] w-12 bg-secondary"></div>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading text-primary mb-6">
            Watch Your Investment<br/>Take Shape
          </h2>
          <p className="text-foreground-muted text-lg max-w-2xl mx-auto">
            Experience complete transparency as we build the future. Track the progress of our flagship project in real time.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Image & Stats Column */}
          <div className="lg:col-span-7 relative group">
            {/* Image Container */}
            <div className="relative h-[500px] lg:h-[700px] w-full rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-700 z-10"></div>
              <Image
                src="/images/project-building.png"
                alt="Milon Grand Residence construction progress"
                fill
                className="object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
              
              {/* Glassmorphism Status Badge */}
              <div className="absolute top-6 left-6 z-20 backdrop-blur-md bg-white/90 border border-white/20 px-6 py-3 rounded-full shadow-lg flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary"></span>
                </span>
                <span className="text-xs font-bold tracking-widest text-primary uppercase">
                  Under Construction
                </span>
              </div>
            </div>

            {/* Floating Info Card */}
            <div className="absolute -bottom-8 lg:-bottom-12 right-6 lg:-right-12 bg-white p-6 sm:p-8 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] w-[85%] sm:w-[320px] z-30 border border-border">
              <div className="flex flex-col gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-foreground-muted uppercase tracking-wider mb-1 block">
                      Location
                    </span>
                    <span className="text-base font-semibold text-primary">
                      Purbachal, Dhaka
                    </span>
                  </div>
                </div>
                <div className="w-full h-[1px] bg-border"></div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-foreground-muted uppercase tracking-wider mb-1 block">
                      Last Updated
                    </span>
                    <span className="text-base font-semibold text-primary">
                      August 2026
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Details Column */}
          <div className="lg:col-span-5 mt-20 lg:mt-0 lg:pl-8">
            <span className="text-sm font-semibold tracking-widest text-secondary uppercase mb-4 block">
              Flagship Project
            </span>
            <h3 className="text-4xl md:text-5xl font-heading text-primary mb-10 leading-tight">
              Padma Eco City
            </h3>

            {/* Overall Progress Bar */}
            <div className="mb-14">
              <div className="flex justify-between items-end mb-4">
                <span className="text-sm font-semibold text-foreground-muted uppercase tracking-wider">
                  Overall Completion
                </span>
                <span className="text-4xl font-heading text-primary">
                  {progress}%
                </span>
              </div>
              <div className="h-3 bg-surface-muted rounded-full w-full relative overflow-hidden">
                <div 
                  className="absolute top-0 left-0 h-full bg-secondary transition-all duration-[2000ms] ease-out rounded-full"
                  style={{ width: `${progress}%` }}
                >
                  <div 
                    className="absolute inset-0 w-full h-full opacity-30" 
                    style={{ 
                      backgroundImage: 'linear-gradient(45deg,rgba(255,255,255,.3) 25%,transparent 25%,transparent 50%,rgba(255,255,255,.3) 50%,rgba(255,255,255,.3) 75%,transparent 75%,transparent)', 
                      backgroundSize: '1rem 1rem' 
                    }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Vertical Timeline */}
            <div className="space-y-6 mb-12 relative before:absolute before:inset-0 before:ml-[15px] before:-translate-x-px before:h-full before:w-[2px] before:bg-border">
              {phases.map((phase, index) => (
                <div key={index} className="relative flex items-center gap-6 group">
                  <div className={`flex items-center justify-center w-8 h-8 rounded-full border-[3px] border-surface shadow-sm shrink-0 z-10 transition-colors duration-500 ${phase.completed ? 'bg-secondary' : 'bg-surface-muted'}`}>
                    {phase.completed ? (
                      <svg className="w-5 h-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <div className="w-2.5 h-2.5 rounded-full bg-border" />
                    )}
                  </div>
                  
                  <div className="flex-1 p-4 rounded-xl border border-border bg-surface/50 backdrop-blur-sm transition-all duration-300 hover:shadow-md hover:border-secondary/30 group-hover:bg-surface group-hover:-translate-y-1">
                    <h4 className={`text-base font-bold mb-1 ${phase.completed ? 'text-primary' : 'text-foreground'}`}>
                      {phase.label}
                    </h4>
                    <span className="text-xs font-medium text-foreground-muted uppercase tracking-wider">
                      {phase.date}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="#"
              className="group inline-flex items-center gap-3 text-sm font-bold text-primary hover:text-secondary transition-colors uppercase tracking-widest"
            >
              <span className="relative overflow-hidden">
                <span className="block transition-transform duration-300 group-hover:-translate-y-full">View Detailed Report</span>
                <span className="block absolute top-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">View Detailed Report</span>
              </span>
              <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center group-hover:bg-secondary/10 transition-colors">
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
