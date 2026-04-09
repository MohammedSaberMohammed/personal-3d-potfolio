/**
 * TypeScript interfaces for Neon District portfolio data entities.
 * Per data-model.md and plan.md.
 */

// ─── Work Experience ────────────────────────────────────────────────────────

export interface WorkExperience {
  id: string;
  company: string;
  role: string;
  period: {
    start: string;
    end: string | 'Present';
  };
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
  isCurrent: boolean;
  color: string;
}

// ─── Projects ────────────────────────────────────────────────────────────────

export interface Project {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  technologies: string[];
  achievements: string[];
  role: string;
  url?: string;
  color: string;
  icon: string;
}

// ─── Skills ──────────────────────────────────────────────────────────────────

export interface Skill {
  name: string;
  proficiency: number;
  years: number;
}

export interface SkillGroup {
  id: string;
  name: string;
  skills: Skill[];
}

// ─── Districts ──────────────────────────────────────────────────────────────

export interface InteractableConfig {
  id: string;
  type: 'holographic-terminal' | 'data-pillar' | 'skill-node' | 'contact-terminal' | 'cv-terminal';
  position: [number, number, number];
  interactionRadius: number;
  contentKey: string;
  xpReward: number;
  label: string;
}

export interface District {
  id: string;
  name: string;
  icon: string;
  description: string;
  bounds: { min: [number, number]; max: [number, number] };
  spawnPoint: [number, number, number];
  interactables: InteractableConfig[];
  ambientColor: string;
}

// ─── Gamification ───────────────────────────────────────────────────────────

export interface GameState {
  xp: number;
  level: number;
  levelTitle: string;
  visitedDistricts: string[];
  interactedElements: string[];
  achievements: string[];
  easterEggs: string[];
  sessionStartTime: number;
}

export interface AchievementDef {
  id: string;
  name: string;
  icon: string;
  description: string;
  condition: (state: GameState) => boolean;
}

// ─── Personal Info ──────────────────────────────────────────────────────────

export interface SocialLink {
  platform: 'github' | 'linkedin' | 'twitter' | 'email';
  url: string;
  label: string;
}

export interface PersonalInfo {
  fullName: string;
  title: string;
  tagline: string;
  email: string;
  location: string;
  socialLinks: SocialLink[];
  bio: string;
  cvUrl?: string;
}

// ─── Contact ────────────────────────────────────────────────────────────────

export interface ContactInfo {
  email: string;
  location: string;
  socialLinks: SocialLink[];
  resumeUrl?: string;
}

// ─── Site Meta ──────────────────────────────────────────────────────────────

export interface SiteMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  ogImage: string;
  twitterHandle?: string;
}
