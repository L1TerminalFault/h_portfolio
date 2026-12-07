"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { IconType } from "react-icons";

interface SectionSvgHeaderProps {
  code: string;
  title: string;
  subtitle?: string;
  icon: IconType;
  accent?: "amber" | "cyan";
}

export function SectionSvgHeader({
  code,
  title,
  subtitle,
  icon: Icon,
  accent = "amber",
}: SectionSvgHeaderProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const svgPaths = Array.from(
        root.querySelectorAll<SVGGeometryElement>(".sec-svg-draw")
      );
      for (const path of svgPaths) {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      }

      const tl = gsap.timeline();
      tl.from(".sec-header-word", {
        y: 34,
        opacity: 0,
        rotateX: -35,
        duration: 0.65,
        stagger: 0.075,
        ease: "power3.out",
      })
        .to(
          svgPaths,
          {
            strokeDashoffset: 0,
            duration: 0.95,
            stagger: 0.1,
            ease: "power2.out",
          },
          0.1
        )
        .from(
          ".sec-header-sub",
          {
            y: 16,
            opacity: 0,
            duration: 0.55,
            ease: "power2.out",
          },
          0.25
        );
    }, rootRef);

    return () => ctx.revert();
  }, [title]);

  const words = title.split(" ");
  const accentColor = accent === "amber" ? "text-amber-400" : "text-cyan-300";

  return (
    <div
      ref={rootRef}
      className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
    >
      <div className="space-y-2.5">
        <div
          className={`sec-header-sub inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] ${accentColor}`}
        >
          <Icon className="h-4 w-4" />
          <span>{code}</span>
        </div>

        <div className="relative">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white flex flex-wrap gap-x-3 gap-y-1 [perspective:600px]">
            {words.map((word, idx) => (
              <span key={`${word}-${idx}`} className="sec-header-word inline-block">
                {word}
              </span>
            ))}
          </h2>

          {/* SVG Survey Contour Underline Draw */}
          <svg
            viewBox="0 0 420 18"
            className="mt-1.5 w-64 sm:w-80 h-3.5 overflow-visible"
            fill="none"
          >
            <path
              className="sec-svg-draw"
              d="M 2 9 L 110 9 L 126 3 L 260 3 L 274 12 L 414 12"
              stroke={accent === "amber" ? "#f59e0b" : "#22d3ee"}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              className="sec-svg-draw"
              d="M 2 15 L 185 15"
              stroke={accent === "amber" ? "#22d3ee" : "#f59e0b"}
              strokeOpacity="0.65"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
          </svg>
        </div>
      </div>

      {subtitle && (
        <p className="sec-header-sub max-w-md text-sm text-slate-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
