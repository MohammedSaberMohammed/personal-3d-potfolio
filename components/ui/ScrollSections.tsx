'use client';

/**
 * V4 Scroll container — 5 content sections with zone dividers.
 * Each section hosts content + GSAP ScrollTrigger targeting.
 */

import HeroSection from './sections/HeroSection';
import ProjectsSection from './sections/ProjectsSection';
import ExperienceSection from './sections/ExperienceSection';
import SkillsSection from './sections/SkillsSection';
import ContactSection from './sections/ContactSection';
import ZoneDivider from './ZoneDivider';
import { useScrollProgress } from '@/hooks/useScrollProgress';

export default function ScrollSections() {
  useScrollProgress();

  return (
    <div id="scroll-container" className="relative z-[2]">
      <section id="section-hero" className="scroll-section" style={{ height: '100vh' }}>
        <HeroSection />
      </section>

      <ZoneDivider zoneName="THE FORGE" zoneIcon="\u{1F528}" color="#00FF41" />

      {/* Forge is a horizontal-scroll pinned section.
       * The inner ProjectsSection sets its own height: 100vh, but pinning
       * eats scroll distance equal to the panning track length, so the
       * outer wrapper gets no extra min-height — pin handles it. */}
      <section id="section-projects" className="scroll-section">
        <ProjectsSection />
      </section>

      <ZoneDivider zoneName="THE ARCHIVE" zoneIcon="\u{1F4DA}" color="#00F0FF" />

      <section id="section-experience" className="scroll-section" style={{ minHeight: '150vh' }}>
        <ExperienceSection />
      </section>

      <ZoneDivider zoneName="THE MAINFRAME" zoneIcon="\u{26A1}" color="#FFB800" />

      <section id="section-skills" className="scroll-section" style={{ minHeight: '150vh' }}>
        <SkillsSection />
      </section>

      <ZoneDivider zoneName="SIGNAL TOWER" zoneIcon="\u{1F4E1}" color="#FF00E5" />

      <section id="section-contact" className="scroll-section" style={{ minHeight: '100vh' }}>
        <ContactSection />
      </section>
    </div>
  );
}
