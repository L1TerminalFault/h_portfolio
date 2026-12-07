"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import {
  LuCode,
  LuCpu,
  LuHardHat,
  LuPickaxe,
  LuShieldCheck,
} from "react-icons/lu";
import { FaCompassDrafting } from "react-icons/fa6";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolioData";
import { SectionSvgHeader } from "./SectionSvgHeader";

const CATEGORY_ICONS = {
  "mining-cad": FaCompassDrafting,
  "core-engineering": LuPickaxe,
  "data-programming": LuCode,
  "safety-standards": LuShieldCheck,
} as const;

const ACCENT_STYLES: Record<
  SkillCategory["accent"],
  { border: string; badge: string; iconBg: string; dot: string }
> = {
  amber: {
    border: "hover:border-amber-400/50",
    badge: "border-amber-500/30 bg-amber-500/10 text-amber-300",
    iconBg: "bg-amber-500/12 text-amber-400 border-amber-500/30",
    dot: "bg-amber-400",
  },
  cyan: {
    border: "hover:border-cyan-400/50",
    badge: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
    iconBg: "bg-cyan-500/12 text-cyan-300 border-cyan-500/30",
    dot: "bg-cyan-400",
  },
  emerald: {
    border: "hover:border-emerald-400/50",
    badge: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    iconBg: "bg-emerald-500/12 text-emerald-300 border-emerald-500/30",
    dot: "bg-emerald-400",
  },
  orange: {
    border: "hover:border-orange-400/50",
    badge: "border-orange-500/30 bg-orange-500/10 text-orange-300",
    iconBg: "bg-orange-500/12 text-orange-300 border-orange-500/30",
    dot: "bg-orange-400",
  },
};

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeTab, setActiveTab] = useState<string>("all");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".skills-tab-anim", {
        y: 16,
        opacity: 0,
        duration: 0.55,
        delay: 0.18,
        ease: "power3.out",
      });
      // gsap.from(".skills-card-anim", {
      //   y: 30,
      //   opacity: 0,
      //   scale: 0.96,
      //   duration: 0.6,
      //   stagger: 0.1,
      //   delay: 0.25,
      //   ease: "power3.out",
      //   clearProps: "transform",
      // });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const visibleCategories =
    activeTab === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeTab);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative min-h-[100dvh] w-full flex items-center pt-18 pb-28"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionSvgHeader
          code="03 // Technical Competencies"
          title="Technical Skills Matrix"
          subtitle="Grouped across mining CAD packages, core engineering methodologies, numerical programming, and safety compliance."
          icon={LuCpu}
          accent="amber"
        />

        {/* Category Filter Tabs * /}
        <div className="skills-tab-anim mb-6 inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/10 bg-[#0c1016] p-1.5">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`relative rounded-xl px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
              activeTab === "all"
                ? "text-slate-950 font-semibold"
                : "text-slate-300 hover:text-white"
            }`}
          >
            {activeTab === "all" && (
              <motion.span
                layoutId="skills-tab-pill"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-xl bg-amber-400"
              />
            )}
            <span className="relative z-10">All Categories</span>
          </button>

          {SKILL_CATEGORIES.map((cat) => {
            const active = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={`relative rounded-xl px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                  active
                    ? "text-slate-950 font-semibold"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skills-tab-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-amber-400"
                  />
                )}
                <span className="relative z-10">{cat.shortLabel}</span>
              </button>
            );
          })}
        </div> */}

        {/* Category Cards Grid */}
        <motion.div
          layout
          className={`grid gap-5 ${
            visibleCategories.length === 1 ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const Icon =
                CATEGORY_ICONS[category.id as keyof typeof CATEGORY_ICONS] ?? LuHardHat;
              const style = ACCENT_STYLES[category.accent];

              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -12 }}
                  transition={{ duration: 0.28 }}
                  className={`skills-card-anim rounded-3xl border border-white/10 bg-[#0d1218]/92 p-5 sm:p-6 transition-colors //${style.border}`}
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-start gap-3">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border ${style.iconBg}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                          {category.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-400">
                          {category.description}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-slate-500">
                      {category.items.length}
                    </span>
                  </div>

                  {category.note && (
                    <p className="mb-3 rounded-xl border border-white/8 bg-white/3 px-3 py-1 font-mono text-[10px] text-slate-400">
                      Note: ({category.note})
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {category.items.map((item, idx) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.04 * idx }}
                        //whileHover={{ scale: 1.02, x: 3 }}
                        className="flex items-center justify-between gap-2 rounded-2xl border border-white/8 bg-[#080b0f]/85 px-3 py-2 transition-colors //hover:border-white/20"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className={`hidden h-1.5 w-1.5 shrink-0 rounded-full ${style.dot}`} />
                          <span className="text-xs sm:text-sm font-medium text-slate-100 truncate">
                            {item.name}
                          </span>
                        </div>
                        <span
                          className={`hidden shrink-0 rounded-lg border px-2 py-0.5 font-mono text-[9px] ${style.badge}`}
                        >
                          {item.tag}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
