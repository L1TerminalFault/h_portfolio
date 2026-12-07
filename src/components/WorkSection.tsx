"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { LuBriefcase, LuClock, LuFolderOpen } from "react-icons/lu";
import { SectionSvgHeader } from "./SectionSvgHeader";

export function WorkSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.from(".exp-card-anim", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative min-h-[100dvh] w-full flex items-center pt-18 pb-28"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionSvgHeader
          code="02 // Site Operations Log"
          title="Field Experience & Works"
          subtitle="Weekly log of field assignments, lab work, and engineering projects."
          icon={LuBriefcase}
          accent="cyan"
        />

        <div className="exp-card-anim relative overflow-hidden rounded-3xl border border-dashed border-white/15 bg-[#0d1218]/92 px-6 py-16 sm:py-20 text-center">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-hazard-stripes" />

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
            <LuFolderOpen className="h-7 w-7" />
          </div>

          <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-amber-300">
            <LuClock className="h-3.5 w-3.5" />
            Updated Weekly
          </span>

          <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold text-white">
            No Works Logged Yet
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm sm:text-base leading-relaxed text-slate-400">
            This section is currently empty. Completed coursework, field logs,
            and engineering projects will be added and updated weekly.
          </p>
        </div>
      </div>
    </section>
  );
}

