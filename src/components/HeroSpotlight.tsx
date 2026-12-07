"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";
import {
  LuArrowRight,
  LuCompass,
  LuHardHat,
  LuLayers,
} from "react-icons/lu";
import { HERO_PROFILE } from "@/data/portfolioData";
import { ExcavatorScene } from "./ExcavatorScene";
import type { SectionId } from "./Navbar";

interface HeroSpotlightProps {
  introFinished: boolean;
  onNavigate: (section: SectionId) => void;
}

export function HeroSpotlight({
  introFinished,
  onNavigate,
}: HeroSpotlightProps) {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!introFinished) return;

    const root = heroRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const svgStrokes = Array.from(
        root.querySelectorAll<SVGGeometryElement>(".hero-name-stroke")
      );
      const contourPaths = Array.from(
        root.querySelectorAll<SVGGeometryElement>(".hero-contour-draw")
      );

      for (const path of [...svgStrokes, ...contourPaths]) {
        const len = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
      }

      const tl = gsap.timeline();

      tl.from(".hero-badge-anim", {
        y: -18,
        opacity: 0,
        duration: 0.55,
        ease: "power3.out",
      })
        .to(
          svgStrokes,
          {
            strokeDashoffset: 0,
            duration: 1.05,
            stagger: 0.06,
            ease: "power3.inOut",
          },
          0.1
        )
        .fromTo(
          ".hero-name-glow",
          { opacity: 0 },
          { opacity: 0.22, duration: 0.5, ease: "power2.out" },
          0.75
        )
        .to(
          contourPaths,
          {
            strokeDashoffset: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: "power2.out",
          },
          0.45
        )
        .from(
          ".hero-role-word",
          {
            y: 26,
            opacity: 0,
            rotateX: -40,
            duration: 0.55,
            stagger: 0.07,
            ease: "power3.out",
          },
          0.35
        )
        .from(
          ".hero-bio-word",
          {
            y: 12,
            opacity: 0,
            duration: 0.4,
            stagger: 0.015,
            ease: "power2.out",
          },
          0.5
        )
        .from(
          ".hero-tag-card",
          {
            y: 20,
            opacity: 0,
            scale: 0.94,
            duration: 0.5,
            stagger: 0.08,
            ease: "back.out(1.4)",
            clearProps: "transform",
          },
          0.75
        )
        .from(
          ".hero-cta-item",
          {
            y: 18,
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.95
        );
    }, heroRef);

    return () => ctx.revert();
  }, [introFinished]);

  const roleWords = HERO_PROFILE.roleTitle.split(" ");
  const bioWords = HERO_PROFILE.bio.split(" ");

  return (
    <section
      id="spotlight"
      ref={heroRef}
      className="relative min-h-[100dvh] w-full overflow-hidden flex items-center"
    >
      {/* Full-Bleed Interactive 3D Three.js Excavator Stage */}
      <div className="absolute inset-0 z-0">
        <ExcavatorScene />
      </div>

      {/* Overlaid Name & Student Details on Top of 3D Scene */}
      <div className="pointer-events-none relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-28">
        <div className="max-w-xl lg:max-w-[560px] space-y-5">

          {/* SVG Stroke-Draw Name: H A F I Z */}
          <div className="space-y-1.5">
j           <SectionSvgHeader
              code="02 // Site Operations Log"
              title={HERO_PROFILE.name}
              subtitle="Hands-on mine planning, drill-and-blast shift inspections, grade control sampling, and production reconciliation."
              icon={LuBriefcase}
              accent="cyan"
            />

            {/* Staggered Role Title */}
            <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.24em] text-cyan-300 flex flex-wrap gap-x-2 [perspective:500px]">
              {roleWords.map((word, idx) => (
                <span key={`${word}-${idx}`} className="hero-role-word inline-block">
                  {word}
                </span>
              ))}
            </p>
          </div>

          {/* Staggered Bio Words on Translucent Backdrop */}
          <div className="pointer-events-auto rounded-2xl border border-white/10 bg-[#080b0f]/70 p-4 sm:p-5 backdrop-blur-md">
            <p className="text-sm sm:text-base leading-relaxed text-slate-200">
              {bioWords.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  className="hero-bio-word inline-block mr-[0.28em]"
                >
                  {word}
                </span>
              ))}
            </p>
          </div>

          {/* Compact Telemetry Cards */}
          <div className="grid grid-cols-2 gap-2.5">
            {HERO_PROFILE.quickTags.map((tag) => (
              <div
                key={tag.label}
                className="hero-tag-card pointer-events-auto rounded-xl border border-white/10 bg-[#0a0f15]/75 px-3.5 py-2.5 backdrop-blur-md"
              >
                <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400">
                  {tag.label}
                </span>
                <span className="mt-0.5 block text-xs sm:text-sm font-medium text-slate-100 truncate">
                  {tag.value}
                </span>
              </div>
            ))}
          </div>

          {/* Interactive Navigation CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className="hero-cta-item pointer-events-auto inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-5 py-3 text-xs sm:text-sm font-mono font-semibold uppercase tracking-wider text-slate-950 //shadow-[0_0_28px_rgba(245,158,11,0.35)] transition-colors hover:bg-amber-300 cursor-pointer"
            >
              <LuLayers className="h-4 w-4" />
              <span>Work Samples</span>
              <LuArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate("contact")}
              className="hero-cta-item pointer-events-auto inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-[#080b0f]/75 px-5 py-3 text-xs sm:text-sm font-mono font-medium uppercase tracking-wider text-slate-100 backdrop-blur-md transition-colors hover:border-cyan-400/60 hover:text-cyan-200 cursor-pointer"
            >
              <LuCompass className="h-4 w-4 text-cyan-400" />
              <span>Let’s Connect</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
