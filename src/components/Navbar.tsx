"use client";

import { motion } from "framer-motion";
import {
  LuBriefcase,
  LuCpu,
  LuCrosshair,
  LuLayers,
  LuMail,
  LuPickaxe,
  LuRotateCcw,
} from "react-icons/lu";

export type SectionId = "spotlight" | "projects" | "experience" | "skills" | "contact" | "work";

interface NavbarProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  onReplayIntro: () => void;
}

export const NAV_SECTIONS: {
  id: SectionId;
  code: string;
  label: string;
  icon: typeof LuCrosshair;
}[] = [
  { id: "spotlight", code: "00", label: "Spotlight", icon: LuCrosshair },
  { id: "work", code: "01", label: "Work", icon: LuLayers },
  //{ id: "projects", code: "01", label: "Projects", icon: LuLayers },
  //{ id: "experience", code: "02", label: "Field Log", icon: LuBriefcase },
  //{ id: "skills", code: "03", label: "Skills", icon: LuCpu },
  { id: "contact", code: "04", label: "Connect", icon: LuMail },
];

export function Navbar({
  activeSection,
  onSelectSection,
  onReplayIntro,
}: NavbarProps) {
  const activeMeta =
    NAV_SECTIONS.find((s) => s.id === activeSection) ?? NAV_SECTIONS[0];

  return (
    <>
      {/* Minimal Top Corner Brand & Section Telemetry */}
      <div className="pointer-events-none fixed top-4 left-4 right-4 z-30 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onSelectSection("spotlight")}
          className="pointer-events-auto inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-[#080b0f]/75 px-3 py-1.5 backdrop-blur-xl transition-colors hover:border-amber-400/50 cursor-pointer"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-amber-400/15 text-amber-400">
            <LuPickaxe className="h-3.5 w-3.5" />
          </span>
          <span className="font-display text-xs font-bold tracking-widest text-white">
            ABDULHAFIZ NESRU
          </span>
	  {/* <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300/90">
            // MINING ENG.
          </span> */}
        </button>

	{/* <div className="pointer-events-auto inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-[#080b0f]/75 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-300 backdrop-blur-xl">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
          <span>
            SEC {activeMeta.code} // {activeMeta.label}
          </span>
        </div> */}
      </div>

      {/* Bottom Floating Dock Navbar */}
      <nav
        aria-label="Section Navigation Dock"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[95vw]"
      >
        <motion.div
          initial={{ y: 36, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 280, damping: 24, delay: 0.15 }}
          className="flex items-center gap-1 rounded-2xl border border-white/15 bg-[#0a0f15]/88 p-1.5 shadow-[0_16px_50px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
        >
          {NAV_SECTIONS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                whileTap={{ scale: 0.95 }}
                className={`relative inline-flex items-center gap-1.5 rounded-xl px-3 sm:px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                  isActive
                    ? "text-slate-950 font-semibold"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="bottom-dock-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-amber-400 //shadow-[0_0_20px_rgba(245,158,11,0.4)]"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
                <span className="relative z-10 hidden sm:inline text-nowrap">{item.label}</span>
              </motion.button>
            );
          })}

        </motion.div>
      </nav>
    </>
  );
}
