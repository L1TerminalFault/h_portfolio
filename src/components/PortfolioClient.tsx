"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { IntroSvgOverlay } from "./IntroSvgOverlay";
import { Navbar, type SectionId } from "./Navbar";
import { HeroSpotlight } from "./HeroSpotlight";
import { ProjectsSection } from "./ProjectsSection";
import { ExperienceSection } from "./ExperienceSection";
import { SkillsSection } from "./SkillsSection";
import { ContactSection } from "./ContactSection";
import { WorkSection } from "./WorkSection";

export function PortfolioClient() {
  const [introKey, setIntroKey] = useState(0);
  const [showIntro, setShowIntro] = useState(true);
  const [introFinished, setIntroFinished] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("spotlight");

  const handleIntroComplete = () => {
    setShowIntro(false);
    setIntroFinished(true);
  };

  const handleReplayIntro = () => {
    setIntroFinished(false);
    setActiveSection("spotlight");
    setIntroKey((prev) => prev + 1);
    setShowIntro(true);
  };

  const handleSelectSection = (section: SectionId) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-[100dvh] bg-[#080b0f] bg-survey-grid text-slate-100 overflow-x-hidden">
      <AnimatePresence>
        {showIntro && (
          <IntroSvgOverlay key={introKey} onComplete={handleIntroComplete} />
        )}
      </AnimatePresence>

      <Navbar
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        onReplayIntro={handleReplayIntro}
      />

      <main className="relative min-h-[100dvh]">
        <AnimatePresence mode="wait">
          {activeSection === "spotlight" && (
            <motion.div
              key="section-spotlight"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <HeroSpotlight
                introFinished={introFinished}
                onNavigate={handleSelectSection}
              />
            </motion.div>
          )}

          {activeSection === "projects" && (
            <motion.div
              key="section-projects"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectsSection />
            </motion.div>
          )}

          {activeSection === "experience" && (
            <motion.div
              key="section-experience"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <ExperienceSection />
            </motion.div>
          )}

          {activeSection === "skills" && (
            <motion.div
              key="section-skills"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <SkillsSection />
            </motion.div>
          )}

          {activeSection === "contact" && (
            <motion.div
              key="section-contact"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <ContactSection />
            </motion.div>
          )}
	  {activeSection === "work" && (
            <motion.div
              key="section-work"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
	    >
              <WorkSection />
	    </motion.div>
	  )}
        </AnimatePresence>
      </main>
    </div>
  );
}
