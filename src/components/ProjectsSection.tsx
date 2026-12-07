"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import {
  LuActivity,
  LuCheck,
  LuCompass,
  LuLayers,
  LuMaximize2,
  LuMountain,
  LuTarget,
  LuWrench,
  LuX,
} from "react-icons/lu";
import { FaExplosion } from "react-icons/fa6";
import { PROJECTS, type ProjectItem } from "@/data/portfolioData";
import { SectionSvgHeader } from "./SectionSvgHeader";

function ProjectBlueprintSvg({
  type,
  animated = true,
}: {
  type: ProjectItem["diagramType"];
  animated?: boolean;
}) {
  if (type === "pit") {
    return (
      <svg viewBox="0 0 360 138" className="w-full h-32" fill="none">
        <motion.path
          d="M 18 28 L 65 28 L 82 50 L 118 50 L 136 74 L 160 74 L 172 106 L 198 106 L 210 74 L 236 74 L 254 50 L 288 50 L 306 28 L 344 28"
          stroke="#f59e0b"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={animated ? { pathLength: 0 } : false}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.15, ease: "easeInOut" }}
        />
        <motion.path
          d="M 48 28 L 152 122 L 218 122 L 320 28"
          stroke="#22d3ee"
          strokeWidth="1.4"
          strokeDasharray="5 5"
          initial={animated ? { pathLength: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, opacity: 0.85 }}
          transition={{ duration: 1.3, delay: 0.25 }}
        />
        <motion.path
          d="M 148 84 Q 185 70 218 88 Q 212 116 184 118 Q 152 114 148 84 Z"
          fill="rgba(245,158,11,0.16)"
          stroke="rgba(245,158,11,0.6)"
          strokeWidth="1.2"
          initial={animated ? { opacity: 0, scale: 0.85 } : false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.55 }}
        />
        <text x="184" y="99" textAnchor="middle" fill="#fbbf24" fontSize="9" fontFamily="monospace">
          ORE BODY
        </text>
        <text x="22" y="18" fill="#94a3b8" fontSize="8" fontFamily="monospace">
          BENCH + HAUL RAMP PROFILE
        </text>
        <text x="262" y="128" fill="#22d3ee" fontSize="8" fontFamily="monospace">
          MAX NPV SHELL
        </text>
      </svg>
    );
  }

  if (type === "slope") {
    return (
      <svg viewBox="0 0 360 138" className="w-full h-32" fill="none">
        <motion.path
          d="M 24 26 L 138 26 L 222 118 L 340 118"
          stroke="#e2e8f0"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={animated ? { pathLength: 0 } : false}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.0, ease: "easeInOut" }}
        />
        <motion.path
          d="M 78 26 Q 145 80 222 118"
          stroke="#f59e0b"
          strokeWidth="1.8"
          strokeDasharray="4 4"
          initial={animated ? { pathLength: 0 } : false}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, delay: 0.25 }}
        />
        {[
          { x1: 158, y1: 48, x2: 108, y2: 68 },
          { x1: 178, y1: 70, x2: 126, y2: 90 },
          { x1: 198, y1: 92, x2: 148, y2: 112 },
        ].map((b, i) => (
          <motion.line
            key={i}
            x1={b.x1}
            y1={b.y1}
            x2={b.x2}
            y2={b.y2}
            stroke="#22d3ee"
            strokeWidth="2.2"
            strokeLinecap="round"
            initial={animated ? { pathLength: 0 } : false}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, delay: 0.45 + i * 0.14 }}
          />
        ))}
        <path
          d="M 142 30 L 220 114"
          stroke="rgba(34,211,238,0.45)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <text x="24" y="16" fill="#94a3b8" fontSize="8" fontFamily="monospace">
          SLIP SURFACE &amp; ROCK BOLT ARRAY
        </text>
        <text x="242" y="38" fill="#22d3ee" fontSize="9" fontFamily="monospace">
          RMR / Q-SYSTEM
        </text>
        <text x="242" y="52" fill="#fbbf24" fontSize="9" fontFamily="monospace">
          FoS &gt; [e.g., 1.5]
        </text>
      </svg>
    );
  }

  const holes = [
    { cx: 64, cy: 44, delay: "0ms" },
    { cx: 128, cy: 44, delay: "25ms" },
    { cx: 192, cy: 44, delay: "50ms" },
    { cx: 256, cy: 44, delay: "75ms" },
    { cx: 96, cy: 90, delay: "42ms" },
    { cx: 160, cy: 90, delay: "67ms" },
    { cx: 224, cy: 90, delay: "92ms" },
    { cx: 288, cy: 90, delay: "117ms" },
  ];

  return (
    <svg viewBox="0 0 360 138" className="w-full h-32" fill="none">
      <line
        x1="64"
        y1="44"
        x2="128"
        y2="44"
        stroke="rgba(34,211,238,0.45)"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      <line
        x1="64"
        y1="44"
        x2="96"
        y2="90"
        stroke="rgba(245,158,11,0.45)"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      <motion.path
        d="M 28 118 L 332 118"
        stroke="#22d3ee"
        strokeWidth="2"
        initial={animated ? { pathLength: 0 } : false}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9 }}
      />
      {holes.map((h, idx) => (
        <g key={idx}>
          <motion.circle
            cx={h.cx}
            cy={h.cy}
            r="14"
            stroke="rgba(245,158,11,0.38)"
            strokeWidth="1"
            initial={animated ? { scale: 0.3, opacity: 0 } : false}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.2 + idx * 0.08 }}
          />
          <circle cx={h.cx} cy={h.cy} r="5" fill="#f59e0b" />
          <text
            x={h.cx}
            y={h.cy - 17}
            textAnchor="middle"
            fill="#cbd5e1"
            fontSize="7.5"
            fontFamily="monospace"
          >
            {h.delay}
          </text>
        </g>
      ))}
      <text x="28" y="16" fill="#94a3b8" fontSize="8" fontFamily="monospace">
        STAGGERED BURDEN x SPACING DELAY
      </text>
      <text x="28" y="132" fill="#22d3ee" fontSize="8" fontFamily="monospace">
        FREE FACE // PPV CONTROLLED
      </text>
    </svg>
  );
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".project-card-anim", {
        y: 36,
        opacity: 0,
        scale: 0.96,
        duration: 0.65,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
      });
      gsap.from(".project-field-anim", {
        y: 14,
        opacity: 0,
        duration: 0.45,
        stagger: 0.035,
        delay: 0.2,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const getProjectIcon = (type: ProjectItem["diagramType"]) => {
    if (type === "pit") return LuMountain;
    if (type === "slope") return LuLayers;
    return FaExplosion;
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative min-h-[100dvh] w-full flex items-center pt-18 pb-28"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionSvgHeader
          code="01 // Work Samples"
          title="Engineering Projects"
          subtitle="Applied mine design, rock mass stabilization, and drill-and-blast optimization studies. Open any dossier for detailed specifications."
          icon={LuCompass}
          accent="amber"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {PROJECTS.map((project) => {
            const Icon = getProjectIcon(project.diagramType);
            return (
              <motion.article
                key={project.id}
                // whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="project-card-anim group relative flex flex-col rounded-3xl border border-white/10 bg-[#0d1218]/92 p-5 transition-colors hover:border-amber-400/45"
              >
                <div className="hidden //flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300">
                    {project.code}
                  </span>
                  <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] text-amber-300">
                    {project.telemetryTag}
                  </span>
                </div>

                <div className="flex items-start gap-3 mb-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-amber-400 group-hover:border-amber-400/40 group-hover:bg-amber-400/10 transition-colors">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] text-slate-400">{project.category}</p>
                    <h3 className="font-display text-lg font-bold text-white leading-snug">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <div className="mb-4 rounded-2xl border border-white/8 bg-[#070a0e] p-2.5 overflow-hidden">
                  <ProjectBlueprintSvg type={project.diagramType} />
                </div>

                <div className="space-y-2.5 text-xs sm:text-sm text-slate-300 flex-1">
                  <div className="project-field-anim">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-amber-400">
                      <LuTarget className="h-3 w-3" /> Objective
                    </span>
                    <p className="mt-0.5 leading-relaxed text-slate-300">{project.objective}</p>
                  </div>

                  <div className="project-field-anim">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                      <LuWrench className="h-3 w-3" /> Tools Used
                    </span>
                    <p className="mt-0.5 font-mono text-[11px] text-slate-200">{project.toolsUsed}</p>
                  </div>

                  <div className="project-field-anim">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      <LuActivity className="h-3 w-3" /> Action
                    </span>
                    <p className="mt-0.5 leading-relaxed text-slate-400">{project.action}</p>
                  </div>

                  <div className="project-field-anim rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-2.5">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                      <LuCheck className="h-3 w-3" /> Outcome
                    </span>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-200">
                      {project.outcome}
                    </p>
                  </div>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedProject(project)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/12 bg-white/4 px-4 py-2 font-mono text-xs uppercase tracking-wider text-slate-200 transition-colors hover:border-amber-400/60 hover:bg-amber-400/10 hover:text-amber-300 cursor-pointer"
                >
                  <LuMaximize2 className="h-3.5 w-3.5" />
                  <span>Open Technical Dossier</span>
                </motion.button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Expandable Technical Dossier Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl border border-white/15 bg-[#0c1117] p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close technical dossier"
                className="absolute top-5 right-5 rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:border-amber-400/50 hover:text-white cursor-pointer"
              >
                <LuX className="h-4 w-4" />
              </button>

              <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
                {selectedProject.code}
              </span>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white pr-10">
                {selectedProject.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-amber-400">
                {selectedProject.category} — {selectedProject.telemetryTag}
              </p>

              <div className="my-5 rounded-2xl border border-white/10 bg-[#070a0e] p-4">
                <ProjectBlueprintSvg type={selectedProject.diagramType} animated={true} />
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5">
                {selectedProject.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-xl border border-white/8 bg-white/3 px-3.5 py-2.5"
                  >
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {spec.label}
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-white">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 text-sm text-slate-300">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-amber-400">
                    Objective
                  </h4>
                  <p className="mt-1 leading-relaxed">{selectedProject.objective}</p>
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                    Tools Used
                  </h4>
                  <p className="mt-1 font-mono text-xs text-slate-200">
                    {selectedProject.toolsUsed}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Engineering Action
                  </h4>
                  <p className="mt-1 leading-relaxed">{selectedProject.action}</p>
                </div>
                <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-300">
                    Outcome
                  </h4>
                  <p className="mt-1 leading-relaxed text-slate-100">
                    {selectedProject.outcome}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
