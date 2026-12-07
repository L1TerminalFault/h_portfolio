"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";
import { LuBriefcase, LuCalendar, LuCheckCheck, LuGauge } from "react-icons/lu";
import { FIELD_EXPERIENCE } from "@/data/portfolioData";
import { SectionSvgHeader } from "./SectionSvgHeader";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const svgLine = root.querySelector<SVGGeometryElement>(".exp-shaft-svg");
      if (svgLine) {
        const len = svgLine.getTotalLength();
        gsap.set(svgLine, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(svgLine, {
          strokeDashoffset: 0,
          duration: 1.25,
          delay: 0.25,
          ease: "power2.out",
        });
      }

      gsap.from(".exp-card-anim", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".exp-word-anim", {
        y: 10,
        opacity: 0,
        duration: 0.4,
        stagger: 0.015,
        delay: 0.3,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const summaryWords = FIELD_EXPERIENCE.summary.split(" ");

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative min-h-[100dvh] w-full flex items-center pt-18 pb-28"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionSvgHeader
          code="02 // Site Operations Log"
          title={`Field Experience: ${FIELD_EXPERIENCE.company}`}
          subtitle="Hands-on mine planning, drill-and-blast shift inspections, grade control sampling, and production reconciliation."
          icon={LuBriefcase}
          accent="cyan"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Role & Staggered Summary */}
          <div className="lg:col-span-5 space-y-5">
            <div className="exp-card-anim flex flex-wrap items-center gap-3 text-xs font-mono">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-amber-300">
                <LuGauge className="h-3.5 w-3.5" />
                {FIELD_EXPERIENCE.role}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-slate-300">
                <LuCalendar className="h-3.5 w-3.5 text-cyan-400" />
                {FIELD_EXPERIENCE.dates}
              </span>
            </div>

            <div className="exp-card-anim rounded-3xl border border-white/10 bg-[#0d1218]/92 p-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-hazard-stripes" />
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400 mb-3">
                Operational Summary
              </p>
              <p className="text-base leading-relaxed text-slate-200">
                {summaryWords.map((word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    className="exp-word-anim inline-block mr-[0.28em]"
                  >
                    {word}
                  </span>
                ))}
              </p>
            </div>
          </div>

          {/* Right Column: SVG Borehole Shaft Draw + Shift Pillars */}
          <div className="lg:col-span-7 relative pl-9 sm:pl-11">
            <svg
              aria-hidden="true"
              viewBox="0 0 12 360"
              className="absolute left-2 top-3 bottom-3 w-3 h-[calc(100%-24px)]"
              preserveAspectRatio="none"
              fill="none"
            >
              <line
                x1="6"
                y1="0"
                x2="6"
                y2="360"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="2"
              />
              <path
                className="exp-shaft-svg"
                d="M 6 0 L 6 360"
                stroke="#22d3ee"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>

            <div className="space-y-4">
              {FIELD_EXPERIENCE.shiftPillars.map((pillar) => (
                <motion.div
                  key={pillar.code}
                  whileHover={{ x: 6 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="exp-card-anim relative rounded-3xl border border-white/10 bg-[#0d1218]/92 p-5 hover:border-cyan-400/45 transition-colors"
                >
                  <span className="absolute -left-[31px] sm:-left-[39px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-amber-400 bg-[#080b0f]">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                  </span>

                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-xs text-cyan-300 tracking-widest">
                      {pillar.code}
                    </span>
                    <LuCheckCheck className="h-4 w-4 text-emerald-400" />
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    {pillar.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
