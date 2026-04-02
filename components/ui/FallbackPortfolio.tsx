/**
 * FallbackPortfolio — complete 2D portfolio for non-WebGL devices.
 * Contains all content sections: hero, timeline, projects, skills, contact.
 * Per tasks.md T060, constitution Art III §3.5.
 *
 * No Three.js / R3F imports. Uses Tailwind CSS + Framer Motion only.
 * Respects prefers-reduced-motion via useReducedMotion hook.
 */
'use client';

import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { personal } from '@/data/personal';
import { experience } from '@/data/experience';
import { projects } from '@/data/projects';
import { skillGroups } from '@/data/skills';
import { achievements } from '@/data/achievements';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { WorkExperience, Project, SkillGroup, SocialLink, Achievement } from '@/data/types';

// ─── Animation helpers ────────────────────────────────────────────────────────

function useFadeUp(reduceMotion: boolean): Variants {
  return {
    hidden: reduceMotion ? {} : { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: reduceMotion
        ? { duration: 0 }
        : { duration: 0.5, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] as const },
    }),
  };
}

// ─── Level colors ─────────────────────────────────────────────────────────────

function levelClass(level: string): string {
  switch (level) {
    case 'master':
      return 'text-accent-cyan border-accent-cyan/40';
    case 'expert':
      return 'text-accent-violet border-accent-violet/40';
    case 'proficient':
      return 'text-emerald-400 border-emerald-400/40';
    default:
      return 'text-text-muted border-text-muted/30';
  }
}

// ─── Prominence colors ────────────────────────────────────────────────────────

function prominenceDotClass(prominence: WorkExperience['prominence']): string {
  switch (prominence) {
    case 'featured':
      return 'bg-accent-cyan shadow-[0_0_8px_var(--accent-cyan)]';
    case 'high':
      return 'bg-blue-400';
    case 'medium':
      return 'bg-slate-400';
    default:
      return 'bg-slate-600';
  }
}

// ─── Section heading ──────────────────────────────────────────────────────────

function SectionHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="font-syne text-4xl font-bold text-text-primary mb-12">{children}</h2>;
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

function HeroSection({ reduceMotion }: { reduceMotion: boolean }) {
  const fadeUp = useFadeUp(reduceMotion);

  return (
    <section
      id="hero"
      aria-label="Hero — introduction"
      className="min-h-screen flex items-center bg-bg-deep px-6 md:px-16 lg:px-24"
    >
      <div className="max-w-3xl">
        <motion.h1
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-syne text-6xl font-bold text-text-primary leading-tight"
        >
          {personal.fullName}
        </motion.h1>

        <motion.p
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-mono text-accent-cyan mt-3 text-lg"
        >
          {personal.title}
        </motion.p>

        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-mono text-text-muted max-w-lg mt-4 leading-relaxed"
        >
          {personal.tagline}
        </motion.p>

        <motion.p
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-text-primary mt-4 max-w-xl leading-relaxed"
        >
          {personal.bio}
        </motion.p>

        {/* Audio removed per feature 002 */}
      </div>
    </section>
  );
}

// ─── Timeline Section ─────────────────────────────────────────────────────────

interface TimelineItemProps {
  item: WorkExperience;
  index: number;
  reduceMotion: boolean;
}

function TimelineItem({ item, index, reduceMotion }: TimelineItemProps) {
  const fadeUp = useFadeUp(reduceMotion);
  const isFeatured = item.prominence === 'featured';

  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className="relative pl-8"
    >
      {/* Vertical line connecting dots */}
      <span className="absolute left-[7px] top-4 bottom-0 w-px bg-white/10" aria-hidden="true" />

      {/* Timeline dot */}
      <span
        className={`absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full flex-shrink-0 ${prominenceDotClass(item.prominence)}`}
        aria-hidden="true"
      />

      <div className={isFeatured ? 'border-l-2 border-accent-cyan/30 pl-4 -ml-4' : ''}>
        <div className="flex flex-wrap items-baseline gap-2 mb-1">
          <h3
            className={`font-syne font-bold ${isFeatured ? 'text-xl text-text-primary' : 'text-lg text-text-primary'}`}
          >
            {item.role}
          </h3>
          <span className="text-text-muted text-sm font-mono">@ {item.organization}</span>
        </div>

        <p className="font-mono text-xs text-text-muted mb-2">
          {item.period.start} — {item.period.end}
        </p>

        <p className="text-text-primary text-sm leading-relaxed mb-3">{item.description}</p>

        {item.technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5" aria-label="Technologies">
            {item.technologies.map((tech) => (
              <span
                key={tech}
                className="bg-bg-deep border border-white/10 text-text-muted text-xs font-mono rounded px-2 py-0.5"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function TimelineSection({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <section
      id="timeline"
      aria-label="Career timeline"
      className="min-h-screen bg-bg-surface/30 px-6 md:px-16 lg:px-24 py-24"
    >
      <SectionHeading>Career Journey</SectionHeading>
      <div className="max-w-3xl space-y-12">
        {experience.map((item, i) => (
          <TimelineItem key={item.id} item={item} index={i} reduceMotion={reduceMotion} />
        ))}
      </div>
    </section>
  );
}

// ─── Achievements Section ─────────────────────────────────────────────────────

interface AchievementCardProps {
  achievement: Achievement;
  index: number;
  reduceMotion: boolean;
}

function AchievementCard({ achievement, index, reduceMotion }: AchievementCardProps) {
  const fadeUp = useFadeUp(reduceMotion);

  return (
    <motion.div
      custom={index % 3}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      className="bg-bg-surface border border-white/10 rounded-lg p-5 flex flex-col gap-2"
    >
      <span className="font-syne text-3xl font-bold text-accent-cyan leading-none">
        {achievement.metric}
      </span>
      <p className="text-text-primary text-sm font-medium leading-snug">{achievement.label}</p>
      <p className="text-text-muted text-xs leading-relaxed">{achievement.context}</p>
    </motion.div>
  );
}

function AchievementsSection({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <section
      id="achievements"
      aria-label="Key achievements"
      className="bg-bg-surface/30 px-6 md:px-16 lg:px-24 py-24"
    >
      <SectionHeading>Key Achievements</SectionHeading>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl">
        {achievements.map((ach, i) => (
          <AchievementCard key={ach.id} achievement={ach} index={i} reduceMotion={reduceMotion} />
        ))}
      </div>
    </section>
  );
}

// ─── Projects Section ─────────────────────────────────────────────────────────

interface ProjectCardProps {
  project: Project;
  index: number;
  reduceMotion: boolean;
}

function ProjectCard({ project, index, reduceMotion }: ProjectCardProps) {
  const fadeUp = useFadeUp(reduceMotion);

  return (
    <motion.article
      custom={index % 4}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      aria-label={`Project: ${project.name}`}
      className="bg-bg-surface border border-white/10 rounded-lg overflow-hidden flex flex-col"
    >
      {/* Colored accent bar */}
      <div
        className="h-1 w-full flex-shrink-0"
        style={{ backgroundColor: project.color || project.planetColor }}
        aria-hidden="true"
      />

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-2">
          <span className="font-mono text-xs text-text-muted opacity-60">
            PROJ_{project.projectId}
          </span>
          <span
            className="font-mono text-xs px-1.5 py-0.5 rounded border"
            style={{
              borderColor: `${project.color || project.planetColor}40`,
              color: project.color || project.planetColor,
            }}
          >
            {project.shape?.toUpperCase() ?? 'SHAPE'}
          </span>
        </div>
        <h3 className="font-syne text-xl font-bold text-text-primary mb-1">{project.name}</h3>
        <p className="font-mono text-sm text-text-muted mb-4 leading-snug">{project.tagline}</p>

        {project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4" aria-label="Technologies">
            {project.technologies.slice(0, 6).map((tech) => (
              <span
                key={tech}
                className="bg-bg-deep border border-accent-cyan/20 text-accent-cyan text-xs font-mono rounded px-2 py-0.5"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {project.achievements.length > 0 && (
          <p className="text-text-muted text-xs font-mono mt-auto mb-3">
            {project.achievements.length} key achievement
            {project.achievements.length !== 1 ? 's' : ''}
          </p>
        )}

        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${project.name} (opens in new tab)`}
            className="text-accent-cyan text-sm underline underline-offset-2 hover:opacity-80 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan rounded"
          >
            View Project →
          </a>
        )}
      </div>
    </motion.article>
  );
}

function ProjectsSection({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <section
      id="projects"
      aria-label="Major projects"
      className="min-h-screen bg-bg-deep px-6 md:px-16 lg:px-24 py-24"
    >
      <SectionHeading>Major Projects</SectionHeading>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} reduceMotion={reduceMotion} />
        ))}
      </div>
    </section>
  );
}

// ─── Skills Section ───────────────────────────────────────────────────────────

interface SkillGroupCardProps {
  group: SkillGroup;
  index: number;
  reduceMotion: boolean;
}

function SkillGroupCard({ group, index, reduceMotion }: SkillGroupCardProps) {
  const fadeUp = useFadeUp(reduceMotion);

  return (
    <motion.div
      custom={index % 4}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      className="bg-bg-surface border border-white/10 rounded-lg p-5"
    >
      <div className="flex items-center gap-2 mb-4">
        <span
          className="w-2 h-2 rounded-full flex-shrink-0"
          style={{ backgroundColor: group.color }}
          aria-hidden="true"
        />
        <h3 className="font-syne font-bold text-text-primary">{group.name}</h3>
      </div>

      <ul className="flex flex-wrap gap-2" aria-label={`Skills in ${group.name}`}>
        {group.skills.map((skill) => (
          <li key={skill.name}>
            <span
              className={`inline-block bg-bg-deep border text-xs font-mono rounded px-2 py-0.5 ${levelClass(skill.level)}`}
              title={`Level: ${skill.level}`}
            >
              {skill.name}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function SkillsSection({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <section
      id="skills"
      aria-label="Skills and expertise"
      className="min-h-screen bg-bg-surface/30 px-6 md:px-16 lg:px-24 py-24"
    >
      <SectionHeading>Skills &amp; Expertise</SectionHeading>

      {/* Level legend */}
      <div className="flex flex-wrap gap-4 mb-10" aria-label="Proficiency level legend">
        {(['master', 'expert', 'proficient', 'learning'] as const).map((lvl) => (
          <span key={lvl} className={`text-xs font-mono ${levelClass(lvl)}`}>
            {lvl}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl">
        {skillGroups.map((group, i) => (
          <SkillGroupCard key={group.id} group={group} index={i} reduceMotion={reduceMotion} />
        ))}
      </div>
    </section>
  );
}

// ─── Contact Section ──────────────────────────────────────────────────────────

function PlatformIcon({ platform }: { platform: SocialLink['platform'] }) {
  switch (platform) {
    case 'github':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    case 'email':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="22,6 12,13 2,6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return null;
  }
}

interface ContactLinkProps {
  link: SocialLink;
  index: number;
  reduceMotion: boolean;
}

function ContactLink({ link, index, reduceMotion }: ContactLinkProps) {
  const fadeUp = useFadeUp(reduceMotion);

  return (
    <motion.a
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      href={link.url}
      target={link.platform === 'email' ? undefined : '_blank'}
      rel={link.platform === 'email' ? undefined : 'noopener noreferrer'}
      aria-label={link.label}
      className="flex items-center gap-4 p-5 bg-bg-surface border border-white/10 rounded-lg text-text-primary hover:border-accent-cyan/40 hover:text-accent-cyan transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan group"
    >
      <span className="text-text-muted group-hover:text-accent-cyan transition-colors">
        <PlatformIcon platform={link.platform} />
      </span>
      <span className="font-mono text-sm">{link.label}</span>
    </motion.a>
  );
}

function ContactSection({ reduceMotion }: { reduceMotion: boolean }) {
  const contactLinks = personal.socialLinks;

  return (
    <section
      id="contact"
      aria-label="Contact information"
      className="min-h-screen bg-bg-deep px-6 md:px-16 lg:px-24 py-24 flex flex-col justify-center"
    >
      <SectionHeading>Let&#39;s Connect</SectionHeading>
      <p className="text-text-muted font-mono text-sm mb-10 max-w-md">
        Open to senior engineering and tech lead opportunities. Let&#39;s build something
        exceptional.
      </p>
      <div className="flex flex-col gap-4 max-w-sm">
        {contactLinks.map((link, i) => (
          <ContactLink key={link.platform} link={link} index={i} reduceMotion={reduceMotion} />
        ))}
      </div>
    </section>
  );
}

// ─── Root Component ───────────────────────────────────────────────────────────

/**
 * Full 2D portfolio rendered when WebGL / 3D mode is unavailable.
 * All five content sections are included in a single scrollable page.
 */
export function FallbackPortfolio() {
  const reduceMotion = useReducedMotion();

  return (
    <main aria-label="Portfolio — 2D fallback">
      <HeroSection reduceMotion={reduceMotion} />
      <TimelineSection reduceMotion={reduceMotion} />
      <AchievementsSection reduceMotion={reduceMotion} />
      <ProjectsSection reduceMotion={reduceMotion} />
      <SkillsSection reduceMotion={reduceMotion} />
      <ContactSection reduceMotion={reduceMotion} />
    </main>
  );
}

export default FallbackPortfolio;
