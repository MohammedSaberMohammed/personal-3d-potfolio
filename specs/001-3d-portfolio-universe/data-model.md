# Data Model: 3D Portfolio Universe

**Branch**: `001-3d-portfolio-universe` | **Date**: 2026-04-01

## Overview

All portfolio content is stored as typed TypeScript data files in `/data/`.
Components consume data through imports — no runtime fetching, no CMS, no
database. Content updates require editing only `/data/` files.

## Entity Definitions

### WorkExperience

Represents a career era displayed as an orbital ring in the 3D scene.

```typescript
interface WorkExperience {
  /** Unique identifier for the career era */
  id: string;
  /** Role title displayed on the orbital ring label */
  role: string;
  /** Organization name */
  organization: string;
  /** Start year of this career era */
  startYear: number;
  /** End year, or null if current role */
  endYear: number | null;
  /** Formatted display string, e.g. "2022–Present" */
  period: string;
  /** Orbit position: 1 (innermost) to 4 (outermost) */
  orbitIndex: number;
  /** Brief description of responsibilities */
  description: string;
  /** Key technologies used during this era */
  technologies: string[];
  /** Key achievements during this era */
  achievements: string[];
}
```

**Instances**: 4 (fixed)

- `sheenvalue-freelance` — orbitIndex: 1, 2016–2019
- `tvtc` — orbitIndex: 2, 2019–2020
- `tamkeen` — orbitIndex: 3, 2020–2022
- `moj` — orbitIndex: 4, 2022–Present

**Validation rules**:

- `orbitIndex` MUST be unique across all instances (1–4)
- Exactly one instance MUST have `endYear: null` (current role)
- `startYear < endYear` when `endYear` is not null

---

### Project

Represents a major project displayed as a planet node in the 3D scene.

```typescript
interface Project {
  /** URL-safe slug used for deep-linking: /projects/[slug] */
  slug: string;
  /** Display name shown on hover label and detail modal */
  name: string;
  /** Full project description for the detail modal */
  description: string;
  /** Planet visual identity */
  planet: {
    /** Primary color hex code for the planet surface */
    color: string;
    /** Relative size: 1.0 = standard, >1 = larger */
    size: number;
    /** Optional texture identifier for advanced rendering */
    texture?: string;
  };
  /** The orbital ring this planet belongs to (by WorkExperience.id) */
  orbitId: string;
  /** Quantified key achievements */
  achievements: string[];
  /** Mohammed's specific role on this project */
  role: string;
  /** Technologies and frameworks used */
  technologies: string[];
  /** External link to live project, if publicly available */
  url?: string;
}
```

**Instances**: 6 (fixed, non-negotiable per constitution Article V S5.2)

| slug            | name          | orbitId                | planet.color           | planet.size |
| --------------- | ------------- | ---------------------- | ---------------------- | ----------- |
| `najiz`         | Najiz         | `moj`                  | `#2563eb` (blue)       | 1.8         |
| `saip`          | SAIP          | `tamkeen`              | `#d97706` (gold)       | 1.2         |
| `mnar`          | Mnar          | `tamkeen`              | `#0d9488` (teal)       | 1.1         |
| `tanafos`       | Tanafos       | `tamkeen`              | `#ea580c` (orange)     | 1.0         |
| `gdpt-licenses` | GDPT Licenses | `tvtc`                 | `#4b7a5a` (grey-green) | 0.9         |
| `npm-packages`  | NPM Packages  | `sheenvalue-freelance` | `#7c3aed` (purple)     | 0.8         |

**Validation rules**:

- `slug` MUST be unique, URL-safe (lowercase, hyphens only)
- `orbitId` MUST reference a valid `WorkExperience.id`
- `planet.color` MUST be a valid hex color
- `planet.size` MUST be > 0

---

### SkillGroup

Represents a category of related skills displayed in the nebula zone.

```typescript
interface SkillGroup {
  /** Unique identifier */
  id: string;
  /** Display name for the group cluster label */
  name: string;
  /** Individual skills within this group */
  skills: string[];
  /** Relative prominence: 1 = standard, higher = more prominent */
  prominence: number;
}
```

**Instances**: 7

| id                  | name              | prominence | skills (summary)                                     |
| ------------------- | ----------------- | ---------- | ---------------------------------------------------- |
| `frontend-core`     | Frontend Core     | 1.5        | JS/TS, React, Vue, Next.js                           |
| `state-management`  | State Management  | 1.2        | Redux, Zustand, Jotai, Pinia, Vuex                   |
| `architecture`      | Architecture      | 1.3        | Micro-Frontend, Design Systems, Component Libraries  |
| `styling`           | Styling           | 1.0        | SCSS, Tailwind, MUI, Vuetify, Quasar                 |
| `backend-awareness` | Backend Awareness | 0.8        | Node.js, Express, MongoDB, .NET, EF                  |
| `performance`       | Performance       | 1.1        | PWA, Bundle Optimization, Core Web Vitals            |
| `leadership`        | Leadership        | 1.2        | Squad Lead, Mentoring, Code Review, Stakeholder Mgmt |

**Validation rules**:

- `id` MUST be unique
- `skills` array MUST have at least 1 item
- `prominence` MUST be > 0

---

### PersonalInfo

Represents Mohammed's identity and contact details. Singleton.

```typescript
interface PersonalInfo {
  /** Full display name */
  fullName: string;
  /** Professional title */
  title: string;
  /** Short punchy tagline for the hero section */
  tagline: string;
  /** Contact channels */
  contact: {
    email: string;
    linkedIn: string;
    github: string;
    /** Optional additional social/professional links */
    additionalLinks?: Array<{
      label: string;
      url: string;
      icon: string;
    }>;
  };
}
```

**Single instance values**:

- `fullName`: "Mohammed Saber Mohammed"
- `title`: "Senior Frontend Engineer & Tech Lead"
- `tagline`: TBD (to be finalized by content owner)

---

### Achievement

Represents a quantified accomplishment displayed with visual emphasis.

```typescript
interface Achievement {
  /** Unique identifier */
  id: string;
  /** The quantified metric value, e.g. "40%" or "20+" */
  metric: string;
  /** Brief description of the achievement */
  description: string;
  /** Visual emphasis level: 'high' | 'medium' */
  emphasis: 'high' | 'medium';
}
```

**Instances**: 6

| id                   | metric | description                                | emphasis |
| -------------------- | ------ | ------------------------------------------ | -------- |
| `ticket-reduction`   | 40%    | Reduction in production support tickets    | high     |
| `squads-led`         | 3      | Cross-functional squads led simultaneously | high     |
| `microfrontend-apps` | 20+    | Microfrontend apps under Najiz platform    | high     |
| `shared-components`  | 40+    | Shared components in Najiz core-ui         | high     |
| `cicd-reliability`   | --     | Enhanced CI/CD pipeline reliability        | medium   |
| `mfe-architecture`   | --     | Standardized micro-frontend architecture   | medium   |

---

### SiteMeta

SEO and metadata configuration. Singleton.

```typescript
interface SiteMeta {
  /** Site title for <title> tag and OG */
  title: string;
  /** Meta description for SEO */
  description: string;
  /** Canonical site URL */
  url: string;
  /** OG image path (relative to public/) */
  ogImage: string;
  /** Structured data type */
  type: 'website';
  /** Language */
  locale: 'en';
}
```

---

## Entity Relationships

```
WorkExperience (4)
  └── has many → Project (6)  [via Project.orbitId → WorkExperience.id]

Project (6)
  └── references → Achievement (6)  [achievements embedded as strings]

SkillGroup (7)
  └── standalone, no foreign keys

PersonalInfo (1)
  └── standalone singleton

Achievement (6)
  └── standalone, displayed independently throughout the experience

SiteMeta (1)
  └── standalone singleton, consumed by Next.js metadata API
```

## State Shape (Zustand Store)

```typescript
interface PortfolioState {
  /** Currently active scene section */
  activeScene: 'hero' | 'timeline' | 'projects' | 'skills' | 'contact';
  /** Currently selected project slug, or null */
  selectedProject: string | null;
  /** Camera target position for GSAP transitions */
  cameraTarget: [number, number, number];
  /** Whether the project detail modal is open */
  isProjectModalOpen: boolean;
  /** Scroll progress (0 to 1) */
  scrollProgress: number;
  /** Whether audio is enabled */
  isAudioEnabled: boolean;
  /** Whether 3D mode is active (vs 2D fallback) */
  is3DMode: boolean;
  /** Whether the loading screen is visible */
  isLoading: boolean;

  /** Actions */
  setActiveScene: (scene: PortfolioState['activeScene']) => void;
  selectProject: (slug: string | null) => void;
  setCameraTarget: (target: [number, number, number]) => void;
  setScrollProgress: (progress: number) => void;
  toggleAudio: () => void;
  set3DMode: (enabled: boolean) => void;
  setLoading: (loading: boolean) => void;
}
```
