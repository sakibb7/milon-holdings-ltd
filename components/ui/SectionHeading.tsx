import React from "react";

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionHeading({
  label,
  title,
  subtitle,
  align = "left",
  light = false,
}: SectionHeadingProps) {
  const alignClasses = align === "center" ? "text-center items-center" : "text-left items-start";
  const labelColor = "text-secondary";
  const titleColor = light ? "text-white" : "text-foreground";
  const subtitleColor = light ? "text-white/70" : "text-foreground-muted";

  return (
    <div className={`flex flex-col gap-4 ${alignClasses}`}>
      {label && (
        <span
          className={`text-xs font-body font-semibold tracking-[0.2em] uppercase ${labelColor}`}
        >
          {label}
        </span>
      )}
      <h2
        className={`font-heading text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight ${titleColor}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-base sm:text-lg max-w-2xl leading-relaxed ${subtitleColor}`}
        >
          {subtitle}
        </p>
      )}
      <div className="gold-accent-line mt-2" />
    </div>
  );
}
