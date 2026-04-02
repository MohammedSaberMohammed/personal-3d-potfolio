/**
 * TypeScript interfaces for all portfolio data entities.
 * Per data-model.md and constitution Art III §3.3.
 */

// ─── Work Experience ────────────────────────────────────────────────────────

export interface WorkExperience {
  id: string;
  role: string;
  organization: string;
  period: {
    start: string; // ISO date string "YYYY-MM"
    end: string | 'present';
  };
  /** Brief description of the role and responsibilities */
  description: string;
  /** Key achievements — evidence-driven per constitution Art V §5.5 */
  achievements: string[];
  /** Technologies used in this role */
  technologies: string[];
  /** Orbit ring index (0 = innermost) */
  orbitIndex: 0 | 1 | 2 | 3;
  /** Visual prominence — outer orbits are more prominent */
  prominence: 'low' | 'medium' | 'high' | 'featured';
}

// ─── Wireframe Gallery ──────────────────────────────────────────────────────

export type ShapeType =
  | 'box'
  | 'sphere'
  | 'tetrahedron'
  | 'torus'
  | 'octahedron'
  | 'dodecahedron'
  | 'icosahedron'
  | 'torusKnot';

// ─── Projects ────────────────────────────────────────────────────────────────

export interface Project {
  id: string;
  /** URL-safe slug for deep-linking: /projects/[slug] */
  slug: string;
  name: string;
  /** One-sentence tagline */
  tagline: string;
  /** Full description for the project modal */
  description: string;
  /** Technologies used */
  technologies: string[];
  /** Key achievements / metrics */
  achievements: string[];
  /** Mohammed's specific role on the project */
  role: string;
  /** Public URL if available */
  url?: string;
  /** Planet visual character (color theme) */
  planetColor: string;
  /** Planet size multiplier (1.0 = standard) */
  planetScale: number;
  /** Which career era this project belongs to */
  eraId: string;
  /** Short display project ID, e.g. "001" */
  projectId: string;
  /** Primary year the project was active */
  year: number;
  /** Wireframe sculpture geometry shape */
  shape: ShapeType;
  /** Primary neon stroke color (hex) */
  color: string;
  /** Size scale multiplier for the specimen box */
  size: number;
}

// ─── Conveyor ────────────────────────────────────────────────────────────────

export interface ConveyorItem {
  project: Project;
  /** World-space position [x, y, z] along the Z-spine */
  position: [number, number, number];
  /** Which side of the spine this box is on */
  side: 'left' | 'right';
  /** Normalized position 0–1 in the conveyor (0 = first, 1 = last) */
  normalizedT: number;
  /** Index in the projects array */
  index: number;
}

// ─── Skills ──────────────────────────────────────────────────────────────────

export type ProficiencyLevel = 'learning' | 'proficient' | 'expert' | 'master';

export interface Skill {
  name: string;
  level: ProficiencyLevel;
  yearsOfExperience?: number;
}

export interface SkillGroup {
  id: string;
  name: string;
  /** Skills in this nebula cluster */
  skills: Skill[];
  /** Nebula zone position hint */
  nebulaPosition: 'near' | 'mid' | 'far';
  /** Accent color for this cluster */
  color: string;
}

// ─── Personal Info ───────────────────────────────────────────────────────────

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
  /** Short bio for the 2D fallback */
  bio: string;
}

// ─── Achievements ────────────────────────────────────────────────────────────

export interface Achievement {
  id: string;
  /** Quantified metric — the headline number/stat */
  metric: string;
  /** What the metric represents */
  label: string;
  /** Optional additional context */
  context?: string;
  /** Which project/era this achievement belongs to */
  projectId?: string;
  eraId?: string;
}

// ─── Contact Info ────────────────────────────────────────────────────────────

export interface ContactInfo {
  /** Primary email address (displayed as mailto link) */
  email: string;
  /** City/country display text */
  location: string;
  /** External profile links */
  socialLinks: SocialLink[];
  /** Optional URL to downloadable CV/resume */
  resumeUrl?: string;
}

// ─── Site Meta ───────────────────────────────────────────────────────────────

export interface SiteMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  ogImage: string;
  twitterHandle?: string;
}
